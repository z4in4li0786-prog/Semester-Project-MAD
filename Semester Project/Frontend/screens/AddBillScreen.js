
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

export default function AddBillScreen({ route, navigation }) {
  const { headId } = route.params;

  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    voucherNo: '',
    amount: '',
    description: '',
    approvedBy: '',
  });

  const handleChange = (name, value) => {
    setFormData({ ...formData, [name]: value });
  };

  const handleSave = async () => {
    if (!formData.voucherNo || !formData.amount) {
      Alert.alert('Error', 'Voucher No aur Amount zaroori hain!');
      return;
    }

    setLoading(true);

    try {
      await api.post(`/projects/heads/${headId}/bills`, {
        ...formData,
        amount: Number(formData.amount),
      });

      Alert.alert('Success', 'Bill add ho gaya!');
      navigation.goBack();
    } catch (error) {
      Alert.alert('Error', 'Bill add nahi ho saka.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Text style={styles.backIcon}>‹</Text>
          <Text style={styles.backText}>Back</Text>
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Add Bill</Text>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.pageHeading}>
          <Text style={styles.title}>New Bill</Text>
          <Text style={styles.subtitle}>
            Enter the bill information below.
          </Text>
        </View>

        <View style={styles.formCard}>
          <Text style={styles.sectionTitle}>Bill Information</Text>

          <View style={styles.divider} />

          <Text style={styles.label}>Voucher Number *</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g. V-1001"
            placeholderTextColor="#8C959F"
            value={formData.voucherNo}
            onChangeText={(val) => handleChange('voucherNo', val)}
          />

          <Text style={styles.label}>Amount (PKR) *</Text>
          <TextInput
            style={styles.input}
            keyboardType="numeric"
            placeholder="e.g. 5000"
            placeholderTextColor="#8C959F"
            value={formData.amount}
            onChangeText={(val) => handleChange('amount', val)}
          />

          <Text style={styles.label}>Description</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            multiline
            textAlignVertical="top"
            placeholder="Enter bill details..."
            placeholderTextColor="#8C959F"
            value={formData.description}
            onChangeText={(val) => handleChange('description', val)}
          />

          <Text style={styles.label}>Approved By</Text>
          <TextInput
            style={styles.input}
            placeholder="Manager Name"
            placeholderTextColor="#8C959F"
            value={formData.approvedBy}
            onChangeText={(val) => handleChange('approvedBy', val)}
          />

          <TouchableOpacity
            style={[
              styles.saveBtn,
              loading && styles.disabledBtn,
            ]}
            onPress={handleSave}
            disabled={loading}
            activeOpacity={0.8}
          >
            {loading ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={styles.saveBtnText}>Save Bill</Text>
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
    backgroundColor: '#FFFFFF',
  },

  header: {
    height: 58,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#D1D9E0',
    backgroundColor: '#F6F8FA',
  },

  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 16,
  },

  backIcon: {
    fontSize: 28,
    color: '#24292F',
    marginRight: 4,
  },

  backText: {
    fontSize: 13,
    color: '#57606A',
  },

  headerTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#24292F',
  },

  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },

  pageHeading: {
    marginBottom: 20,
  },

  title: {
    fontSize: 22,
    fontWeight: '600',
    color: '#24292F',
    marginBottom: 5,
  },

  subtitle: {
    fontSize: 13,
    color: '#57606A',
  },

  formCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D1D9E0',
    borderRadius: 8,
    padding: 16,
  },

  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#24292F',
  },

  divider: {
    height: 1,
    backgroundColor: '#D8DEE4',
    marginVertical: 14,
  },

  label: {
    fontSize: 13,
    fontWeight: '600',
    color: '#24292F',
    marginBottom: 6,
    marginTop: 12,
  },

  input: {
    minHeight: 40,
    borderWidth: 1,
    borderColor: '#D1D9E0',
    borderRadius: 6,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 12,
    paddingVertical: 9,
    fontSize: 14,
    color: '#24292F',
  },

  textArea: {
    height: 90,
    paddingTop: 10,
  },

  saveBtn: {
    height: 42,
    backgroundColor: '#1F883D',
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 24,
  },

  disabledBtn: {
    opacity: 0.7,
  },

  saveBtnText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
});
