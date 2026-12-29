import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  Alert,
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
  warning: '#9A6700',
  success: '#1F883D',
};

export default function SupplierDetailsScreen({ route, navigation }) {
  const { supplier } = route.params;

  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchPayments = async () => {
    try {
      const response = await api.get(`/suppliers/${supplier._id}/payments`);
      setPayments(response.data);
    } catch (error) {
      Alert.alert('Error', 'Bills load nahi ho sake.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      fetchPayments();
    });
    return unsubscribe;
  }, [navigation]);

  const getStatusColor = (status) => {
    if (status === 'Paid') return COLORS.success;
    if (status === 'Partially Paid') return COLORS.warning;
    return COLORS.danger;
  };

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
          {supplier.name}
        </Text>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Supplier Information */}
        <View style={styles.infoCard}>
          <Text style={styles.cardHeading}>Supplier Information</Text>

          <View style={styles.infoRow}>
            <Text style={styles.label}>Phone</Text>
            <Text style={styles.value}>{supplier.phone || 'N/A'}</Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.label}>Address</Text>
            <Text style={styles.value}>{supplier.address || 'N/A'}</Text>
          </View>
        </View>

        {/* Material Bills Header */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Material Bills</Text>

          <TouchableOpacity
            style={styles.addBillBtn}
            onPress={() => navigation.navigate('AddSupplierPayment', { supplier })}
            activeOpacity={0.7}
          >
            <Text style={styles.addBillText}>+ Add Bill</Text>
          </TouchableOpacity>
        </View>

        {/* Loading */}
        {loading ? (
          <ActivityIndicator
            size="large"
            color={COLORS.primary}
            style={styles.loader}
          />
        ) : payments.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>
              Abhi koi bill add nahi kiya gaya.
            </Text>
          </View>
        ) : (
          payments.map((item) => (
            <View key={item._id} style={styles.card}>
              <View style={styles.row}>
                <Text style={styles.materialName}>
                  {item.materialName}
                </Text>

                <Text
                  style={[
                    styles.status,
                    { color: getStatusColor(item.status) },
                  ]}
                >
                  {item.status.toUpperCase()}
                </Text>
              </View>

              <View style={styles.detailsSection}>
                <Text style={styles.detail}>
                  Qty: {item.totalQuantity} x Rate: PKR {item.ratePerUnit}
                </Text>

                <Text style={styles.amount}>
                  Total Amount: PKR {item.totalAmount.toLocaleString()}
                </Text>

                <Text style={styles.amount}>
                  Paid: PKR {(item.paidAmount || 0).toLocaleString()}
                </Text>
              </View>

              <View style={styles.remainingRow}>
                <Text style={styles.remainingText}>Remaining</Text>

                <Text style={styles.remainingAmount}>
                  PKR {item.remainingAmount.toLocaleString()}
                </Text>
              </View>

              {item.remainingAmount > 0 && (
                <TouchableOpacity
                  style={styles.payBtn}
                  onPress={() =>
                    navigation.navigate('AddSupplierPaymentEntry', {
                      bill: item,
                      supplierName: supplier.name,
                    })
                  }
                  activeOpacity={0.8}
                >
                  <Text style={styles.payBtnText}>💰 Pay Now</Text>
                </TouchableOpacity>
              )}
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
    backgroundColor: COLORS.surface,
    paddingHorizontal: 16,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },

  backButton: {
    marginRight: 14,
    paddingRight: 4,
  },

  backBtn: {
    color: COLORS.text,
    fontSize: 32,
    lineHeight: 36,
  },

  headerTitle: {
    flex: 1,
    color: COLORS.text,
    fontSize: 20,
    fontWeight: '600',
  },

  scrollContent: {
    padding: 16,
    paddingBottom: 30,
  },

  infoCard: {
    backgroundColor: COLORS.surface,
    padding: 16,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 24,
  },

  cardHeading: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 14,
  },

  infoRow: {
    marginBottom: 12,
  },

  label: {
    fontSize: 13,
    color: COLORS.secondary,
    marginBottom: 4,
  },

  value: {
    fontSize: 14,
    color: COLORS.text,
    fontWeight: '600',
  },

  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.text,
  },

  addBillBtn: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 6,
  },

  addBillText: {
    color: COLORS.surface,
    fontWeight: '600',
    fontSize: 13,
  },

  loader: {
    marginTop: 30,
  },

  emptyContainer: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 6,
    padding: 20,
    alignItems: 'center',
  },

  emptyText: {
    color: COLORS.secondary,
    fontSize: 14,
  },

  card: {
    backgroundColor: COLORS.surface,
    padding: 16,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 12,
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
    gap: 8,
  },

  materialName: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.text,
  },

  status: {
    fontSize: 11,
    fontWeight: '700',
  },

  detailsSection: {
    gap: 7,
  },

  detail: {
    fontSize: 13,
    color: COLORS.secondary,
  },

  amount: {
    fontSize: 14,
    fontWeight: '500',
    color: COLORS.text,
  },

  remainingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 14,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingTop: 12,
  },

  remainingText: {
    fontSize: 14,
    color: COLORS.secondary,
  },

  remainingAmount: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.danger,
  },

  payBtn: {
    backgroundColor: COLORS.primary,
    padding: 11,
    borderRadius: 6,
    marginTop: 14,
    alignItems: 'center',
  },

  payBtnText: {
    color: COLORS.surface,
    fontWeight: '600',
    fontSize: 14,
  },
});