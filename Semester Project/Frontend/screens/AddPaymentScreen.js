import React, { useState } from 'react';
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

export default function AddPaymentScreen({ route, navigation }) {
  const { employeeId, empName } = route.params;
  const [loading, setLoading] = useState(false);

  const [month, setMonth] = useState('');
  const [baseSalary, setBaseSalary] = useState('');
  const [status, setStatus] = useState('Paid');
  const [deductions, setDeductions] = useState([{ reason: '', amount: '' }]);
  const [allowances, setAllowances] = useState([{ name: '', amount: '' }]);

  const addDeduction = () =>
    setDeductions([...deductions, { reason: '', amount: '' }]);

  const removeDeduction = (index) =>
    setDeductions(deductions.filter((_, i) => i !== index));

  const updateDeduction = (index, field, value) => {
    const updated = [...deductions];
    updated[index][field] = value;
    setDeductions(updated);
  };

  const addAllowance = () =>
    setAllowances([...allowances, { name: '', amount: '' }]);

  const removeAllowance = (index) =>
    setAllowances(allowances.filter((_, i) => i !== index));

  const updateAllowance = (index, field, value) => {
    const updated = [...allowances];
    updated[index][field] = value;
    setAllowances(updated);
  };

  const totalDeductions = deductions.reduce(
    (acc, d) => acc + (Number(d.amount) || 0),
    0
  );

  const totalAllowances = allowances.reduce(
    (acc, a) => acc + (Number(a.amount) || 0),
    0
  );

  const calculatedFinal =
    (Number(baseSalary) || 0) + totalAllowances - totalDeductions;

  const handleSave = async () => {
    if (!month || !baseSalary) {
      Alert.alert('Error', 'Month aur Base Salary zaroori hain!');
      return;
    }

    setLoading(true);

    try {
      await api.post(`/employees/${employeeId}/payments`, {
        month,
        baseSalary: Number(baseSalary),
        deductions: deductions
          .filter(d => d.reason && d.amount)
          .map(d => ({
            reason: d.reason,
            amount: Number(d.amount),
          })),
        allowances: allowances
          .filter(a => a.name && a.amount)
          .map(a => ({
            name: a.name,
            amount: Number(a.amount),
          })),
        finalAmount: calculatedFinal,
        status,
      });

      Alert.alert('Success', 'Payment successfully add ho gayi!');
      navigation.goBack();
    } catch (error) {
      Alert.alert(
        'Error',
        error.response?.data?.message || 'Payment add nahi ho saki.'
      );
    } finally {
      setLoading(false);
    }
  };

  const renderInput = (label, value, onChangeText, placeholder, numeric = false) => (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        style={styles.input}
        placeholder={placeholder}
        placeholderTextColor="#8C959F"
        value={value}
        onChangeText={onChangeText}
        keyboardType={numeric ? 'numeric' : 'default'}
      />
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backBtn}>‹</Text>
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Add Payment</Text>
      </View>

      <ScrollView
        contentContainerStyle={styles.form}
        showsVerticalScrollIndicator={false}
      >
        {/* Employee Information */}
        <View style={styles.employeeCard}>
          <Text style={styles.employeeLabel}>PAYMENT FOR</Text>
          <Text style={styles.empName}>{empName}</Text>
        </View>

        {/* Basic Details */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Payment Details</Text>

          {renderInput(
            'Month',
            month,
            setMonth,
            'e.g. December 2026'
          )}

          {renderInput(
            'Base Salary (PKR)',
            baseSalary,
            setBaseSalary,
            '50000',
            true
          )}
        </View>

        {/* Allowances */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionRow}>
            <View>
              <Text style={styles.sectionTitle}>Allowances</Text>
              <Text style={styles.sectionDescription}>
                Additional payments and bonuses
              </Text>
            </View>

            <TouchableOpacity
              style={styles.addButton}
              onPress={addAllowance}
            >
              <Text style={styles.addBtn}>+ Add</Text>
            </TouchableOpacity>
          </View>

          {allowances.map((a, index) => (
            <View key={index} style={styles.itemRow}>
              <TextInput
                style={[styles.input, styles.nameInput]}
                placeholder="Name (Bonus)"
                placeholderTextColor="#8C959F"
                value={a.name}
                onChangeText={(val) =>
                  updateAllowance(index, 'name', val)
                }
              />

              <TextInput
                style={[styles.input, styles.amountInput]}
                placeholder="Amount"
                placeholderTextColor="#8C959F"
                keyboardType="numeric"
                value={a.amount}
                onChangeText={(val) =>
                  updateAllowance(index, 'amount', val)
                }
              />

              {allowances.length > 1 && (
                <TouchableOpacity
                  style={styles.removeButton}
                  onPress={() => removeAllowance(index)}
                >
                  <Text style={styles.removeBtn}>×</Text>
                </TouchableOpacity>
              )}
            </View>
          ))}
        </View>

        {/* Deductions */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionRow}>
            <View>
              <Text style={styles.sectionTitle}>Deductions</Text>
              <Text style={styles.sectionDescription}>
                Loans and other deductions
              </Text>
            </View>

            <TouchableOpacity
              style={styles.addButton}
              onPress={addDeduction}
            >
              <Text style={styles.addBtn}>+ Add</Text>
            </TouchableOpacity>
          </View>

          {deductions.map((d, index) => (
            <View key={index} style={styles.itemRow}>
              <TextInput
                style={[styles.input, styles.nameInput]}
                placeholder="Reason (Loan)"
                placeholderTextColor="#8C959F"
                value={d.reason}
                onChangeText={(val) =>
                  updateDeduction(index, 'reason', val)
                }
              />

              <TextInput
                style={[styles.input, styles.amountInput]}
                placeholder="Amount"
                placeholderTextColor="#8C959F"
                keyboardType="numeric"
                value={d.amount}
                onChangeText={(val) =>
                  updateDeduction(index, 'amount', val)
                }
              />

              {deductions.length > 1 && (
                <TouchableOpacity
                  style={styles.removeButton}
                  onPress={() => removeDeduction(index)}
                >
                  <Text style={styles.removeBtn}>×</Text>
                </TouchableOpacity>
              )}
            </View>
          ))}
        </View>

        {/* Salary Summary */}
        <View style={styles.summaryBox}>
          <Text style={styles.summaryTitle}>Payment Summary</Text>

          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Base Salary</Text>
            <Text style={styles.summaryValue}>
              PKR {(Number(baseSalary) || 0).toLocaleString()}
            </Text>
          </View>

          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Total Allowances</Text>
            <Text style={styles.allowanceValue}>
              + PKR {totalAllowances.toLocaleString()}
            </Text>
          </View>

          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Total Deductions</Text>
            <Text style={styles.deductionValue}>
              - PKR {totalDeductions.toLocaleString()}
            </Text>
          </View>

          <View style={styles.summaryDivider} />

          <View style={styles.netPayRow}>
            <View>
              <Text style={styles.netPayLabel}>Net Pay</Text>
              <Text style={styles.netPayDescription}>
                Final payable amount
              </Text>
            </View>

            <Text style={styles.netPayValue}>
              PKR {calculatedFinal.toLocaleString()}
            </Text>
          </View>
        </View>

        {/* Payment Status */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Payment Status</Text>

          <View style={styles.statusRow}>
            <TouchableOpacity
              style={[
                styles.statusBtn,
                status === 'Paid' && styles.activePaid,
              ]}
              onPress={() => setStatus('Paid')}
            >
              <Text
                style={[
                  styles.statusText,
                  status === 'Paid' && styles.activeStatusText,
                ]}
              >
                Paid
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.statusBtn,
                status === 'Pending' && styles.activePending,
              ]}
              onPress={() => setStatus('Pending')}
            >
              <Text
                style={[
                  styles.statusText,
                  status === 'Pending' && styles.activePendingText,
                ]}
              >
                Pending
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Save */}
        <TouchableOpacity
          style={[styles.saveBtn, loading && styles.disabledButton]}
          onPress={handleSave}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text style={styles.saveBtnText}>Save Payment</Text>
          )}
        </TouchableOpacity>

        <Text style={styles.footerText}>
          Review payment details before saving.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F6F8FA',
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#D1D9E0',
  },

  backButton: {
    marginRight: 14,
  },

  backBtn: {
    color: '#1F2328',
    fontSize: 30,
    lineHeight: 34,
  },

  headerTitle: {
    color: '#1F2328',
    fontSize: 20,
    fontWeight: '600',
  },

  form: {
    padding: 16,
    paddingBottom: 35,
  },

  employeeCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D1D9E0',
    borderRadius: 6,
    padding: 16,
    marginBottom: 14,
  },

  employeeLabel: {
    color: '#656D76',
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 0.7,
    marginBottom: 5,
  },

  empName: {
    color: '#1F2328',
    fontSize: 17,
    fontWeight: '600',
  },

  sectionCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D1D9E0',
    borderRadius: 6,
    padding: 16,
    marginBottom: 14,
  },

  sectionTitle: {
    color: '#1F2328',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 5,
  },

  sectionDescription: {
    color: '#656D76',
    fontSize: 12,
    marginTop: 2,
  },

  field: {
    marginTop: 13,
  },

  label: {
    color: '#1F2328',
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 7,
  },

  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D1D9E0',
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 11,
    color: '#1F2328',
    fontSize: 14,
    marginBottom: 10,
  },

  sectionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },

  addButton: {
    backgroundColor: '#F6F8FA',
    borderWidth: 1,
    borderColor: '#D1D9E0',
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 7,
  },

  addBtn: {
    color: '#1F883D',
    fontSize: 13,
    fontWeight: '600',
  },

  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  nameInput: {
    flex: 2,
    marginRight: 8,
  },

  amountInput: {
    flex: 1,
  },

  removeButton: {
    paddingHorizontal: 9,
    paddingBottom: 10,
    justifyContent: 'center',
  },

  removeBtn: {
    color: '#CF222E',
    fontSize: 23,
    fontWeight: '500',
  },

  summaryBox: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D1D9E0',
    borderRadius: 6,
    padding: 16,
    marginBottom: 14,
  },

  summaryTitle: {
    color: '#1F2328',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 15,
  },

  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },

  summaryLabel: {
    color: '#656D76',
    fontSize: 13,
  },

  summaryValue: {
    color: '#1F2328',
    fontSize: 13,
    fontWeight: '500',
  },

  allowanceValue: {
    color: '#1A7F37',
    fontSize: 13,
    fontWeight: '600',
  },

  deductionValue: {
    color: '#CF222E',
    fontSize: 13,
    fontWeight: '600',
  },

  summaryDivider: {
    height: 1,
    backgroundColor: '#D1D9E0',
    marginVertical: 5,
  },

  netPayRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  },

  netPayLabel: {
    color: '#1F2328',
    fontSize: 15,
    fontWeight: '600',
  },

  netPayDescription: {
    color: '#656D76',
    fontSize: 11,
    marginTop: 3,
  },

  netPayValue: {
    color: '#1A7F37',
    fontSize: 17,
    fontWeight: '700',
  },

  statusRow: {
    flexDirection: 'row',
    marginTop: 12,
    gap: 10,
  },

  statusBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#D1D9E0',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
  },

  activePaid: {
    backgroundColor: '#1F883D',
    borderColor: '#1F883D',
  },

  activePending: {
    backgroundColor: '#FFF8C5',
    borderColor: '#D4A72C',
  },

  statusText: {
    color: '#1F2328',
    fontSize: 14,
    fontWeight: '600',
  },

  activeStatusText: {
    color: '#FFFFFF',
  },

  activePendingText: {
    color: '#7D4E00',
  },

  saveBtn: {
    backgroundColor: '#1F883D',
    borderRadius: 6,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 5,
  },

  disabledButton: {
    opacity: 0.7,
  },

  saveBtnText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },

  footerText: {
    color: '#656D76',
    fontSize: 11,
    textAlign: 'center',
    marginTop: 12,
  },
});