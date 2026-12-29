import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import api from '../services/api';

const COLORS = {
  background: '#F6F8FA',
  surface: '#FFFFFF',
  border: '#D1D9E0',
  text: '#1F2328',
  secondary: '#656D76',
  placeholder: '#8C959F',
  primary: '#1F883D',
  danger: '#CF222E',
};

export default function HeadDetailsScreen({ route, navigation }) {
  const { head } = route.params;
  const [bills, setBills] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchBills = async () => {
    try {
      const response = await api.get(`/projects/heads/${head._id}/bills`);
      setBills(response.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      fetchBills();
    });
    return unsubscribe;
  }, [navigation]);

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Text style={styles.backBtn}>‹</Text>
        </TouchableOpacity>

        <Text style={styles.headerTitle} numberOfLines={1}>
          {head.name}
        </Text>

        <TouchableOpacity
          onPress={() =>
            navigation.navigate('AddBill', { headId: head._id })
          }
          style={styles.addHeaderBtn}
          activeOpacity={0.8}
        >
          <Text style={styles.addHeaderBtnText}>+ Bill</Text>
        </TouchableOpacity>
      </View>

      {/* Bills List */}
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {loading ? (
          <ActivityIndicator
            size="large"
            color={COLORS.primary}
            style={styles.loader}
          />
        ) : bills.length === 0 ? (
          <Text style={styles.emptyText}>
            Abhi koi bill add nahi kiya gaya.
          </Text>
        ) : (
          bills.map((bill) => (
            <View key={bill._id} style={styles.card}>
              <View style={styles.cardHeader}>
                <View style={styles.voucherContainer}>
                  <Text style={styles.metaLabel}>VOUCHER</Text>
                  <Text style={styles.voucher}>
                    {bill.voucherNo}
                  </Text>
                </View>

                <Text style={styles.amount}>
                  PKR {bill.amount}
                </Text>
              </View>

              <View style={styles.divider} />

              <Text style={styles.desc}>
                {bill.description}
              </Text>

              <Text style={styles.date}>
                Date: {new Date(bill.date).toLocaleDateString('en-GB')}
              </Text>
            </View>
          ))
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
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },

  backButton: {
    marginRight: 12,
  },

  backBtn: {
    color: COLORS.text,
    fontSize: 32,
    lineHeight: 36,
  },

  headerTitle: {
    flex: 1,
    color: COLORS.text,
    fontSize: 18,
    fontWeight: '700',
  },

  addHeaderBtn: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 6,
    marginLeft: 10,
  },

  addHeaderBtnText: {
    color: COLORS.surface,
    fontWeight: '700',
    fontSize: 13,
  },

  content: {
    padding: 16,
    paddingBottom: 30,
  },

  loader: {
    marginTop: 30,
  },

  emptyText: {
    textAlign: 'center',
    color: COLORS.secondary,
    fontSize: 14,
    marginTop: 35,
  },

  card: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 6,
    padding: 16,
    marginBottom: 12,
  },

  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
    gap: 10,
  },

  voucherContainer: {
    flex: 1,
  },

  metaLabel: {
    fontSize: 10,
    color: COLORS.secondary,
    fontWeight: '700',
    letterSpacing: 0.6,
    marginBottom: 4,
  },

  voucher: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.text,
  },

  amount: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.danger,
  },

  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginBottom: 12,
  },

  desc: {
    fontSize: 14,
    color: COLORS.text,
    marginBottom: 10,
  },

  date: {
    fontSize: 12,
    color: COLORS.secondary,
  },
});