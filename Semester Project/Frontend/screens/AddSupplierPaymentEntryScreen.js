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

export default function AddSupplierPaymentEntryScreen({ route, navigation }) {
  const { bill, supplierName } = route.params;
  const [paidAmount, setPaidAmount] = useState('');
  const [note, setNote] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    if (!paidAmount || Number(paidAmount) <= 0) {
      Alert.alert('Error', 'Sahi amount daalein!');
      return;
    }

    if (Number(paidAmount) > bill.remainingAmount) {
      Alert.alert(
        'Error',
        `Amount remaining (PKR ${bill.remainingAmount}) se zyada nahi ho sakta!`
      );
      return;
    }

    setLoading(true);

    try {
      await api.post('/suppliers/payments/entry', {
        paymentDetailId: bill._id,
        paidAmount: Number(paidAmount),
        note: note,
      });

      Alert.alert('Success', 'Payment successfully ho gayi!');
      navigation.goBack();
    } catch (error) {
      Alert.alert(
        'Error',
        error.response?.data?.message || 'Payment nahi ho saki.'
      );
    } finally {
      setLoading(false);
    }
  };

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

        <Text style={styles.headerTitle}>Pay Supplier</Text>
      </View>

      <ScrollView
        contentContainerStyle={styles.form}
        showsVerticalScrollIndicator={false}
      >
        {/* Bill Information */}
        <View style={styles.billCard}>
          <Text style={styles.cardEyebrow}>BILL DETAILS</Text>

          <Text style={styles.billTitle}>{bill.materialName}</Text>
          <Text style={styles.billDetail}>
            Supplier: {supplierName}
          </Text>

          <View style={styles.cardDivider} />

          <View style={styles.billRow}>
            <Text style={styles.billLabel}>Total Amount</Text>
            <Text style={styles.billValue}>
              PKR {bill.totalAmount.toLocaleString()}
            </Text>
          </View>

          <View style={styles.billRow}>
            <Text style={styles.billLabel}>Paid Amount</Text>
            <Text style={styles.billValue}>
              PKR {(bill.paidAmount || 0).toLocaleString()}
            </Text>
          </View>

          <View style={styles.billRow}>
            <Text style={styles.remainingLabel}>Remaining</Text>
            <Text style={styles.remainingValue}>
              PKR {bill.remainingAmount.toLocaleString()}
            </Text>
          </View>
        </View>

        {/* Payment Form */}
        <View style={styles.formCard}>
          <Text style={styles.sectionTitle}>Payment Information</Text>
          <Text style={styles.sectionDescription}>
            Enter the amount you want to pay to this supplier.
          </Text>

          <View style={styles.field}>
            <Text style={styles.label}>Payment Amount (PKR)</Text>

            <TextInput
              style={styles.input}
              keyboardType="numeric"
              value={paidAmount}
              onChangeText={setPaidAmount}
              placeholder={`Max: ${bill.remainingAmount}`}
              placeholderTextColor="#8C959F"
            />
          </View>

          <View style={styles.field}>
            <Text style={styles.label}>Note (Optional)</Text>

            <TextInput
              style={[styles.input, styles.noteInput]}
              multiline
              textAlignVertical="top"
              value={note}
              onChangeText={setNote}
              placeholder="e.g. Cash payment, bank transfer"
              placeholderTextColor="#8C959F"
            />
          </View>

          <TouchableOpacity
            style={[styles.btn, loading && styles.disabledButton]}
            onPress={handleSave}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={styles.btnText}>Save Payment</Text>
            )}
          </TouchableOpacity>
        </View>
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
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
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
    paddingBottom: 30,
  },

  billCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D1D9E0',
    borderRadius: 6,
    padding: 16,
    marginBottom: 14,
  },

  cardEyebrow: {
    color: '#656D76',
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 0.7,
    marginBottom: 8,
  },

  billTitle: {
    fontSize: 17,
    fontWeight: '600',
    color: '#1F2328',
    marginBottom: 5,
  },

  billDetail: {
    fontSize: 13,
    color: '#656D76',
    marginBottom: 15,
  },

  cardDivider: {
    height: 1,
    backgroundColor: '#D1D9E0',
    marginBottom: 14,
  },

  billRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },

  billLabel: {
    fontSize: 13,
    color: '#656D76',
  },

  billValue: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1F2328',
  },

  remainingLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1F2328',
  },

  remainingValue: {
    fontSize: 15,
    fontWeight: '700',
    color: '#CF222E',
  },

  formCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D1D9E0',
    borderRadius: 6,
    padding: 16,
  },

  sectionTitle: {
    color: '#1F2328',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 5,
  },

  sectionDescription: {
    color: '#656D76',
    fontSize: 13,
    lineHeight: 19,
    marginBottom: 18,
  },

  field: {
    marginBottom: 12,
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
    paddingVertical: 12,
    color: '#1F2328',
    fontSize: 14,
    marginBottom: 5,
  },

  noteInput: {
    height: 90,
    paddingTop: 12,
  },

  btn: {
    backgroundColor: '#1F883D',
    paddingVertical: 14,
    borderRadius: 6,
    alignItems: 'center',
    marginTop: 12,
  },

  disabledButton: {
    opacity: 0.7,
  },

  btnText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 14,
  },
});