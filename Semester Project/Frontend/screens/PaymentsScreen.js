import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  Alert,
  TouchableOpacity
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import api from '../services/api';
import { SkeletonCard } from '../components/Skeleton';

const COLORS = {
  background: '#F6F8FA',
  surface: '#FFFFFF',
  border: '#D1D9E0',
  text: '#1F2328',
  secondary: '#656D76',
  placeholder: '#8C959F',
  green: '#1F883D',
  greenLight: '#DAFBE1',
  red: '#CF222E',
  redLight: '#FFEBE9',
  yellow: '#9A6700',
  yellowLight: '#FFF8C5',
};

export default function PaymentsScreen({ route, navigation }) {
  const { employeeId, isAdminView } = route.params || {};
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchPayments = async () => {
    try {
      const url = isAdminView
        ? `/employees/${employeeId}/payments`
        : '/employees/payments/history';

      const response = await api.get(url);
      setPayments(response.data);
    } catch (error) {
      Alert.alert("Error", "Payments load nahi ho sake.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPayments();
  }, []);

  const latestPayment = payments.length > 0 ? payments[0] : null;

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Payments</Text>

        {latestPayment && (
          <View style={styles.latestCard}>
            <Text style={styles.latestMonth}>
              Latest - {latestPayment.month}
            </Text>

            <Text style={styles.latestAmount}>
              PKR {latestPayment.finalAmount
                ? latestPayment.finalAmount.toLocaleString()
                : '0'}
            </Text>

            <View
              style={[
                styles.paidTag,
                latestPayment.status === 'Pending' && styles.pendingTag
              ]}
            >
              <Text
                style={[
                  styles.paidTagText,
                  latestPayment.status === 'Pending' && styles.pendingTagText
                ]}
              >
                {latestPayment.status || 'N/A'}
              </Text>
            </View>
          </View>
        )}
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Admin Add Payment */}
        {isAdminView && (
          <TouchableOpacity
            style={styles.addPaymentBtn}
            onPress={() =>
              navigation.navigate('AddPayment', {
                employeeId,
                empName: 'Employee'
              })
            }
          >
            <Text style={styles.addPaymentBtnText}>
              + Add New Payment
            </Text>
          </TouchableOpacity>
        )}

        {/* Employee Loan Details */}
        {!isAdminView && (
          <TouchableOpacity
            style={styles.loanBtn}
            onPress={() => navigation.navigate('LoanScreen')}
          >
            <Text style={styles.loanBtnText}>
              💰 View My Loan Details
            </Text>
          </TouchableOpacity>
        )}

        <Text style={styles.sectionTitle}>History</Text>

        {loading ? (
          <View>
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
          </View>
        ) : payments.length === 0 ? (
          <Text style={styles.emptyText}>
            Abhi tak koi payment history nahi hai.
          </Text>
        ) : (
          payments.map((payment) => (
            <View key={payment._id} style={styles.historyCard}>
              <View style={styles.historyTop}>
                <Text style={styles.historyMonth}>
                  {payment.month}
                </Text>

                <View
                  style={[
                    styles.statusTag,
                    payment.status === 'Paid'
                      ? styles.statusPaid
                      : styles.statusPending
                  ]}
                >
                  <Text
                    style={[
                      styles.statusText,
                      payment.status === 'Paid'
                        ? styles.statusTextPaid
                        : styles.statusTextPending
                    ]}
                  >
                    {payment.status}
                  </Text>
                </View>
              </View>

              <Text style={styles.historyDetail}>
                Base PKR {payment.baseSalary
                  ? payment.baseSalary.toLocaleString()
                  : '0'}
              </Text>

              {Array.isArray(payment.allowances) &&
                payment.allowances.length > 0 && (
                  <>
                    <Text style={styles.subSectionTitle}>
                      Allowances:
                    </Text>

                    {payment.allowances.map((a, i) => (
                      <Text key={i} style={styles.allowanceText}>
                        • {a.name}: +PKR {a.amount}
                      </Text>
                    ))}
                  </>
                )}

              {Array.isArray(payment.deductions) &&
                payment.deductions.length > 0 && (
                  <>
                    <Text style={styles.subSectionTitle}>
                      Deductions:
                    </Text>

                    {payment.deductions.map((d, i) => (
                      <Text key={i} style={styles.deductionText}>
                        • {d.reason}: -PKR {d.amount}
                      </Text>
                    ))}
                  </>
                )}

              <View style={styles.netPayContainer}>
                <Text style={styles.netPayLabel}>Net Pay</Text>

                <Text style={styles.netPayAmount}>
                  PKR {payment.finalAmount
                    ? payment.finalAmount.toLocaleString()
                    : '0'}
                </Text>
              </View>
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
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },

  headerTitle: {
    color: COLORS.text,
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 16,
  },

  scrollContent: {
    padding: 16,
    paddingBottom: 30,
  },

  latestCard: {
    backgroundColor: COLORS.surface,
    padding: 16,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  latestMonth: {
    color: COLORS.secondary,
    fontSize: 13,
    marginBottom: 6,
  },

  latestAmount: {
    color: COLORS.text,
    fontSize: 30,
    fontWeight: '700',
    marginBottom: 12,
  },

  paidTag: {
    backgroundColor: COLORS.greenLight,
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
  },

  paidTagText: {
    color: COLORS.green,
    fontWeight: '600',
    fontSize: 12,
  },

  pendingTag: {
    backgroundColor: COLORS.yellowLight,
  },

  pendingTagText: {
    color: COLORS.yellow,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 14,
  },

  addPaymentBtn: {
    backgroundColor: COLORS.green,
    padding: 14,
    borderRadius: 6,
    alignItems: 'center',
    marginBottom: 20,
  },

  addPaymentBtnText: {
    color: COLORS.surface,
    fontWeight: '600',
    fontSize: 15,
  },

  loanBtn: {
    backgroundColor: COLORS.surface,
    padding: 14,
    borderRadius: 6,
    alignItems: 'center',
    marginBottom: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  loanBtnText: {
    color: COLORS.text,
    fontWeight: '600',
    fontSize: 15,
  },

  emptyText: {
    color: COLORS.secondary,
    textAlign: 'center',
    marginTop: 24,
    fontSize: 14,
  },

  historyCard: {
    backgroundColor: COLORS.surface,
    padding: 16,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 12,
  },

  historyTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },

  historyMonth: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.text,
  },

  historyDetail: {
    fontSize: 14,
    color: COLORS.secondary,
    marginTop: 4,
  },

  subSectionTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.text,
    marginTop: 12,
    marginBottom: 4,
  },

  allowanceText: {
    fontSize: 13,
    marginLeft: 10,
    marginTop: 4,
    color: COLORS.green,
  },

  deductionText: {
    fontSize: 13,
    marginLeft: 10,
    marginTop: 4,
    color: COLORS.red,
  },

  netPayContainer: {
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    marginTop: 14,
    paddingTop: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  netPayLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.text,
  },

  netPayAmount: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.text,
  },

  statusTag: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
  },

  statusPaid: {
    backgroundColor: COLORS.greenLight,
  },

  statusPending: {
    backgroundColor: COLORS.yellowLight,
  },

  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },

  statusTextPaid: {
    color: COLORS.green,
  },

  statusTextPending: {
    color: COLORS.yellow,
  },
});