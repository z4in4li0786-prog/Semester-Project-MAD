import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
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
  primaryLight: '#DAFBE1',
  danger: '#CF222E',
  success: '#1A7F37',
};

export default function EmployeeLoanScreen({ route, navigation }) {
  const { employeeId, empName } = route.params;

  const [amount, setAmount] = useState('');
  const [reason, setReason] = useState('');
  const [loading, setLoading] = useState(false);
  const [loans, setLoans] = useState([]);
  const [repayments, setRepayments] = useState([]);
  const [summary, setSummary] = useState(null);
  const [fetching, setFetching] = useState(true);

  // Fetch loan data
  const fetchLoanData = async () => {
    try {
      const response = await api.get(`/employees/${employeeId}/loans`);
      setLoans(response.data.loans || []);
      setRepayments(response.data.repayments || []);
      setSummary(response.data.summary || null);
    } catch (error) {
      console.log('Loan fetch error:', error);
    } finally {
      setFetching(false);
    }
  };

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      fetchLoanData();
    });
    return unsubscribe;
  }, [navigation]);

  const handleAddLoan = async () => {
    if (!amount || !reason) {
      Alert.alert('Error', 'Amount aur Reason dono likhein!');
      return;
    }

    setLoading(true);

    try {
      await api.post(`/employees/${employeeId}/loans`, {
        amount: Number(amount),
        reason,
      });

      Alert.alert('Success', 'Loan add ho gaya!');
      setAmount('');
      setReason('');
      fetchLoanData();
    } catch (error) {
      Alert.alert('Error', 'Loan add nahi ho saka.');
    } finally {
      setLoading(false);
    }
  };

  const renderSummaryRow = (label, value, valueStyle = {}) => (
    <View style={styles.summaryRow}>
      <Text style={styles.summaryLabel}>{label}</Text>
      <Text style={[styles.summaryValue, valueStyle]}>
        PKR {value?.toLocaleString() || 0}
      </Text>
    </View>
  );

  const renderRecord = (date, reasonText, amountText, amountStyle) => (
    <View style={styles.recordCard}>
      <View style={styles.recordRow}>
        <Text style={styles.recordDate}>
          {new Date(date).toLocaleDateString('en-GB')}
        </Text>
        <Text style={styles.recordReason}>{reasonText}</Text>
      </View>

      <Text style={[styles.recordAmount, amountStyle]}>
        {amountText}
      </Text>
    </View>
  );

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

        <Text style={styles.headerTitle}>Loan Management</Text>
      </View>

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Employee */}
        <View style={styles.employeeSection}>
          <Text style={styles.employeeLabel}>EMPLOYEE</Text>
          <Text style={styles.empName}>{empName}</Text>
        </View>

        {/* Loan Summary */}
        {summary && (
          <View style={styles.summaryCard}>
            <Text style={styles.summaryTitle}>Loan Summary</Text>

            {renderSummaryRow('Total Loan', summary.totalLoan)}
            <View style={styles.divider} />

            {renderSummaryRow('Total Repaid', summary.totalRepaid)}
            <View style={styles.divider} />

            {renderSummaryRow(
              'Remaining',
              summary.remaining,
              { color: COLORS.danger }
            )}
          </View>
        )}

        {/* Add Loan Form */}
        <View style={styles.formCard}>
          <Text style={styles.sectionTitle}>Add New Loan</Text>
          <Text style={styles.sectionSubtitle}>
            Enter the loan amount and reason below.
          </Text>

          <Text style={styles.label}>Loan Amount (PKR)</Text>
          <TextInput
            style={styles.input}
            keyboardType="numeric"
            value={amount}
            onChangeText={setAmount}
            placeholder="e.g. 5000"
            placeholderTextColor={COLORS.placeholder}
          />

          <Text style={styles.label}>Reason</Text>
          <TextInput
            style={styles.input}
            value={reason}
            onChangeText={setReason}
            placeholder="e.g. Medical Emergency"
            placeholderTextColor={COLORS.placeholder}
          />

          <TouchableOpacity
            style={[styles.btn, loading && styles.disabledBtn]}
            onPress={handleAddLoan}
            disabled={loading}
            activeOpacity={0.8}
          >
            {loading ? (
              <ActivityIndicator color={COLORS.surface} />
            ) : (
              <Text style={styles.btnText}>Save Loan</Text>
            )}
          </TouchableOpacity>
        </View>

        {/* Loan Records */}
        <View style={styles.recordsSection}>
          <Text style={styles.sectionTitle}>Loan Records</Text>

          {fetching ? (
            <ActivityIndicator color={COLORS.primary} />
          ) : loans.length === 0 ? (
            <Text style={styles.emptyText}>
              Koi loan record nahi hai.
            </Text>
          ) : (
            loans.map((loan, index) => (
              <View key={index}>
                {renderRecord(
                  loan.issueDate,
                  loan.reason,
                  `+ PKR ${loan.amount.toLocaleString()}`,
                  { color: COLORS.danger }
                )}
              </View>
            ))
          )}
        </View>

        {/* Repayments */}
        <View style={styles.recordsSection}>
          <Text style={styles.sectionTitle}>Repayments</Text>

          {fetching ? (
            <ActivityIndicator color={COLORS.primary} />
          ) : repayments.length === 0 ? (
            <Text style={styles.emptyText}>
              Koi repayment record nahi hai.
            </Text>
          ) : (
            repayments.map((rep, index) => (
              <View key={index}>
                {renderRecord(
                  rep.repayDate,
                  rep.reason,
                  `- PKR ${rep.amount.toLocaleString()}`,
                  { color: COLORS.success }
                )}
              </View>
            ))
          )}
        </View>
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
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },

  backButton: {
    marginRight: 14,
  },

  backBtn: {
    fontSize: 32,
    lineHeight: 36,
    color: COLORS.text,
  },

  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.text,
  },

  content: {
    padding: 16,
    paddingBottom: 35,
  },

  employeeSection: {
    marginBottom: 18,
  },

  employeeLabel: {
    color: COLORS.secondary,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.7,
    marginBottom: 5,
  },

  empName: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.text,
  },

  summaryCard: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 6,
    padding: 16,
    marginBottom: 20,
  },

  summaryTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 12,
  },

  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 9,
  },

  summaryLabel: {
    fontSize: 13,
    color: COLORS.secondary,
  },

  summaryValue: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.text,
  },

  divider: {
    height: 1,
    backgroundColor: COLORS.border,
  },

  formCard: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 6,
    padding: 16,
    marginBottom: 22,
  },

  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 5,
  },

  sectionSubtitle: {
    fontSize: 12,
    color: COLORS.secondary,
    marginBottom: 18,
  },

  label: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 7,
  },

  input: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 14,
    color: COLORS.text,
    marginBottom: 16,
  },

  btn: {
    backgroundColor: COLORS.primary,
    paddingVertical: 13,
    borderRadius: 6,
    alignItems: 'center',
    marginTop: 4,
  },

  disabledBtn: {
    opacity: 0.7,
  },

  btnText: {
    color: COLORS.surface,
    fontSize: 14,
    fontWeight: '700',
  },

  recordsSection: {
    marginBottom: 22,
  },

  recordCard: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 6,
    padding: 14,
    marginTop: 10,
  },

  recordRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 10,
    gap: 10,
  },

  recordDate: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.text,
  },

  recordReason: {
    fontSize: 12,
    color: COLORS.secondary,
    flexShrink: 1,
    textAlign: 'right',
  },

  recordAmount: {
    fontSize: 14,
    fontWeight: '700',
  },

  emptyText: {
    color: COLORS.secondary,
    fontSize: 13,
    fontStyle: 'italic',
    marginTop: 8,
  },
});