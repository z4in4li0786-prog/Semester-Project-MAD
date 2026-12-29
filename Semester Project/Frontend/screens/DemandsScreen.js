
import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  Alert
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import api from '../services/api';

const COLORS = {
  background: '#F6F8FA',
  white: '#FFFFFF',
  border: '#D1D9E0',
  text: '#1F2328',
  secondary: '#656D76',
  green: '#1F883D',
  greenLight: '#DAFBE1',
  red: '#CF222E',
  redLight: '#FFEBE9',
  orange: '#9A6700',
  orangeLight: '#FFF8C5',
  blue: '#0969DA',
  grayLight: '#F6F8FA',
};

export default function DemandsScreen({ navigation }) {
  const [demands, setDemands] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchDemands = async () => {
    try {
      const response = await api.get('/demands');
      setDemands(response.data);
    } catch (error) {
      Alert.alert("Error", "Demands load nahi ho sake.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      fetchDemands();
    });
    return unsubscribe;
  }, [navigation]);

  const handleStatusUpdate = async (id, newStatus) => {
    try {
      await api.put(`/demands/${id}/status`, { status: newStatus });
      Alert.alert("Success", `Demand ${newStatus} ho gayi!`);
      fetchDemands();
    } catch (error) {
      Alert.alert("Error", "Status update nahi ho saka.");
    }
  };

  const getStatusStyle = (status) => {
    if (status === 'approved' || status === 'payment_released') {
      return {
        backgroundColor: COLORS.greenLight,
        color: COLORS.green,
      };
    }

    if (status === 'rejected') {
      return {
        backgroundColor: COLORS.redLight,
        color: COLORS.red,
      };
    }

    if (status === 'recommended') {
      return {
        backgroundColor: COLORS.orangeLight,
        color: COLORS.orange,
      };
    }

    return {
      backgroundColor: COLORS.grayLight,
      color: COLORS.secondary,
    };
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
          activeOpacity={0.7}
        >
          <Text style={styles.backBtn}>‹</Text>
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Manage Demands</Text>

        <TouchableOpacity
          onPress={() => navigation.navigate('AddDemand')}
          style={styles.addHeaderBtn}
          activeOpacity={0.7}
        >
          <Text style={styles.addHeaderBtnText}>+ Add</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {loading ? (
          <ActivityIndicator
            size="large"
            color={COLORS.green}
            style={styles.loader}
          />
        ) : demands.length === 0 ? (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyTitle}>No demands yet</Text>
            <Text style={styles.emptyText}>
              Koi demand nahi hai. Upar "+ Add" daba kar add karein.
            </Text>
          </View>
        ) : (
          demands.map((demand) => {
            const statusStyle = getStatusStyle(demand.status);

            return (
              <View key={demand._id} style={styles.card}>
                {/* Demand title and status */}
                <View style={styles.cardHeader}>
                  <Text style={styles.title}>
                    {demand.title}
                  </Text>

                  <View
                    style={[
                      styles.statusBadge,
                      { backgroundColor: statusStyle.backgroundColor }
                    ]}
                  >
                    <Text
                      style={[
                        styles.status,
                        { color: statusStyle.color }
                      ]}
                    >
                      {demand.status.toUpperCase()}
                    </Text>
                  </View>
                </View>

                {/* Description */}
                <Text style={styles.desc}>
                  {demand.description}
                </Text>

                {/* Quotation */}
                <View style={styles.amountContainer}>
                  <Text style={styles.amountLabel}>
                    Quotation Amount
                  </Text>
                  <Text style={styles.amount}>
                    PKR {demand.quotationAmount}
                  </Text>
                </View>

                {/* Created by */}
                <View style={styles.createdByContainer}>
                  <Text style={styles.createdByLabel}>
                    Created by
                  </Text>
                  <Text style={styles.createdBy}>
                    {demand.createdBy?.username || 'N/A'}
                  </Text>
                </View>

                {/* Approve / Reject Actions */}
                {demand.status === 'generated' && (
                  <View style={styles.actionRow}>
                    <TouchableOpacity
                      style={styles.approveBtn}
                      onPress={() =>
                        handleStatusUpdate(demand._id, 'approved')
                      }
                      activeOpacity={0.8}
                    >
                      <Text style={styles.approveBtnText}>
                        Approve
                      </Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      style={styles.rejectBtn}
                      onPress={() =>
                        handleStatusUpdate(demand._id, 'rejected')
                      }
                      activeOpacity={0.8}
                    >
                      <Text style={styles.rejectBtnText}>
                        Reject
                      </Text>
                    </TouchableOpacity>
                  </View>
                )}
              </View>
            );
          })
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  header: {
    backgroundColor: COLORS.white,
    paddingHorizontal: 16,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },

  backButton: {
    marginRight: 12,
    paddingRight: 4,
  },

  backBtn: {
    color: COLORS.text,
    fontSize: 30,
    lineHeight: 34,
  },

  headerTitle: {
    color: COLORS.text,
    fontSize: 20,
    fontWeight: '700',
    flex: 1,
  },

  addHeaderBtn: {
    backgroundColor: COLORS.green,
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 6,
  },

  addHeaderBtnText: {
    color: COLORS.white,
    fontWeight: '600',
    fontSize: 13,
  },

  scrollContent: {
    padding: 16,
    paddingBottom: 30,
  },

  loader: {
    marginTop: 30,
  },

  emptyCard: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 6,
    padding: 24,
    alignItems: 'center',
    marginTop: 10,
  },

  emptyTitle: {
    color: COLORS.text,
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },

  emptyText: {
    textAlign: 'center',
    color: COLORS.secondary,
    fontSize: 13,
    lineHeight: 20,
  },

  card: {
    backgroundColor: COLORS.white,
    padding: 16,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 12,
  },

  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
    gap: 10,
  },

  title: {
    flex: 1,
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.text,
  },

  statusBadge: {
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 6,
  },

  status: {
    fontSize: 10,
    fontWeight: '700',
  },

  desc: {
    fontSize: 14,
    color: COLORS.secondary,
    lineHeight: 21,
    marginBottom: 16,
  },

  amountContainer: {
    backgroundColor: COLORS.grayLight,
    borderRadius: 6,
    padding: 12,
    marginBottom: 12,
  },

  amountLabel: {
    fontSize: 12,
    color: COLORS.secondary,
    marginBottom: 5,
  },

  amount: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.text,
  },

  createdByContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },

  createdByLabel: {
    fontSize: 12,
    color: COLORS.secondary,
  },

  createdBy: {
    fontSize: 13,
    color: COLORS.text,
    fontWeight: '600',
  },

  actionRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 16,
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },

  approveBtn: {
    backgroundColor: COLORS.green,
    padding: 11,
    borderRadius: 6,
    flex: 1,
    alignItems: 'center',
  },

  approveBtnText: {
    color: COLORS.white,
    fontWeight: '600',
    fontSize: 14,
  },

  rejectBtn: {
    backgroundColor: COLORS.white,
    padding: 11,
    borderRadius: 6,
    flex: 1,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.red,
  },

  rejectBtnText: {
    color: COLORS.red,
    fontWeight: '600',
    fontSize: 14,
  },
});
