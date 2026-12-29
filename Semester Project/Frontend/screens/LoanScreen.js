import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  ActivityIndicator,
  Alert,
  TouchableOpacity,
  RefreshControl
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
  green: '#1F883D',
  greenLight: '#DAFBE1',
  red: '#CF222E',
  redLight: '#FFEBE9',
  yellow: '#9A6700',
  yellowLight: '#FFF8C5',
};

export default function LoanScreen({ navigation }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchLoanData = async () => {
    try {
      const response = await api.get('/employees/me/loans');
      setData(response.data);
    } catch (error) {
      Alert.alert("Error", "Loan details load nahi ho sakin.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLoanData();
  }, []);

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchLoanData();
    setRefreshing(false);
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.center}>
        <ActivityIndicator size="large" color={COLORS.green} />
      </SafeAreaView>
    );
  }

  const summary = data?.summary || {
    totalLoan: 0,
    totalRepaid: 0,
    remaining: 0
  };

  const progressPercentage = summary.totalLoan > 0
    ? ((summary.totalRepaid / summary.totalLoan) * 100).toFixed(0)
    : 0;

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

        <Text style={styles.headerTitle}>My Loan</Text>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={COLORS.green}
          />
        }
      >
        {/* Loan Summary */}
        <View style={styles.summaryCard}>
          <View style={styles.summaryHeader}>
            <Text style={styles.summaryTitle}>Remaining Balance</Text>

            {summary.remaining > 0 ? (
              <View style={styles.activeTag}>
                <Text style={styles.activeTagText}>Active</Text>
              </View>
            ) : (
              <View style={styles.clearedTag}>
                <Text style={styles.clearedTagText}>Cleared</Text>
              </View>
            )}
          </View>

          <Text style={styles.amountText}>
            PKR {summary.remaining.toLocaleString()}
          </Text>

          <View style={styles.progressBarBg}>
            <View
              style={[
                styles.progressBarFill,
                { width: `${progressPercentage}%` }
              ]}
            />
          </View>

          <Text style={styles.progressText}>
            {progressPercentage}% repaid of PKR {summary.totalLoan.toLocaleString()}
          </Text>
        </View>

        {/* Loan Records */}
        <Text style={styles.sectionTitle}>Loan Records</Text>

        {data?.loans?.length === 0 ? (
          <Text style={styles.emptyText}>Koi loan record nahi hai.</Text>
        ) : (
          data?.loans?.map((loan, index) => (
            <View key={index} style={styles.historyCard}>
              <View style={styles.row}>
                <Text style={styles.dateText}>
                  {new Date(loan.issueDate).toLocaleDateString('en-GB')}
                </Text>

                <Text style={styles.reasonText}>
                  {loan.reason}
                </Text>
              </View>

              {loan.employeeId?.name && (
                <Text style={styles.employeeText}>
                  Employee: {loan.employeeId.name}
                </Text>
              )}

              <Text style={styles.loanAmount}>
                + PKR {loan.amount.toLocaleString()}
              </Text>
            </View>
          ))
        )}

        {/* Repayments */}
        <Text style={styles.sectionTitle}>Repayments</Text>

        {data?.repayments?.length === 0 ? (
          <Text style={styles.emptyText}>Koi repayment record nahi hai.</Text>
        ) : (
          data?.repayments?.map((rep, index) => (
            <View key={index} style={styles.historyCard}>
              <View style={styles.row}>
                <Text style={styles.dateText}>
                  {new Date(rep.repayDate).toLocaleDateString('en-GB')}
                </Text>

                <Text style={styles.reasonText}>
                  {rep.reason}
                </Text>
              </View>

              <Text style={[styles.loanAmount, styles.repaymentAmount]}>
                - PKR {rep.amount.toLocaleString()}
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

  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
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
    paddingRight: 4,
  },

  backBtn: {
    color: COLORS.text,
    fontSize: 32,
    lineHeight: 36,
  },

  headerTitle: {
    color: COLORS.text,
    fontSize: 20,
    fontWeight: '600',
  },

  scrollContent: {
    padding: 16,
    paddingBottom: 30,
  },

  summaryCard: {
    backgroundColor: COLORS.surface,
    padding: 16,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 24,
  },

  summaryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },

  summaryTitle: {
    color: COLORS.secondary,
    fontSize: 14,
    fontWeight: '500',
  },

  activeTag: {
    backgroundColor: COLORS.yellowLight,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },

  activeTagText: {
    color: COLORS.yellow,
    fontSize: 12,
    fontWeight: '600',
  },

  clearedTag: {
    backgroundColor: COLORS.greenLight,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },

  clearedTagText: {
    color: COLORS.green,
    fontSize: 12,
    fontWeight: '600',
  },

  amountText: {
    fontSize: 32,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 18,
  },

  progressBarBg: {
    height: 10,
    backgroundColor: COLORS.border,
    borderRadius: 5,
    marginBottom: 10,
    overflow: 'hidden',
  },

  progressBarFill: {
    height: '100%',
    backgroundColor: COLORS.green,
    borderRadius: 5,
  },

  progressText: {
    fontSize: 12,
    color: COLORS.secondary,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 12,
    marginTop: 8,
  },

  emptyText: {
    color: COLORS.secondary,
    fontSize: 14,
    marginBottom: 20,
  },

  historyCard: {
    backgroundColor: COLORS.surface,
    padding: 16,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 10,
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
    gap: 10,
  },

  dateText: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.text,
  },

  reasonText: {
    fontSize: 13,
    color: COLORS.secondary,
    flexShrink: 1,
    textAlign: 'right',
  },

  employeeText: {
    fontSize: 13,
    color: COLORS.secondary,
    fontWeight: '500',
    marginBottom: 8,
  },

  loanAmount: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.red,
  },

  repaymentAmount: {
    color: COLORS.green,
  },
});