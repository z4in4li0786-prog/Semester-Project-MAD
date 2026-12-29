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

export default function AddSupplierPaymentScreen({ route, navigation }) {
  const { supplier } = route.params;
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    materialName: '',
    totalQuantity: '',
    ratePerUnit: '',
    note: '',
  });

  const handleChange = (name, value) => {
    setFormData({ ...formData, [name]: value });
  };

  const handleSave = async () => {
    if (
      !formData.materialName ||
      !formData.totalQuantity ||
      !formData.ratePerUnit
    ) {
      Alert.alert(
        'Error',
        'Material Name, Quantity aur Rate zaroori hain!'
      );
      return;
    }

    setLoading(true);

    try {
      await api.post('/suppliers/payments', {
        supplierId: supplier._id,
        materialName: formData.materialName,
        totalQuantity: Number(formData.totalQuantity),
        ratePerUnit: Number(formData.ratePerUnit),
        note: formData.note,
      });

      Alert.alert('Success', 'Bill add ho gaya!');
      navigation.goBack();
    } catch (error) {
      Alert.alert(
        'Error',
        error.response?.data?.message || 'Bill add nahi ho saka.'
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

        <Text style={styles.headerTitle}>Add Material Bill</Text>
      </View>

      <ScrollView
        contentContainerStyle={styles.form}
        showsVerticalScrollIndicator={false}
      >
        {/* Supplier Information */}
        <View style={styles.supplierCard}>
          <Text style={styles.supplierLabel}>BILL FOR SUPPLIER</Text>
          <Text style={styles.supplierName}>{supplier.name}</Text>
        </View>

        {/* Material Details */}
        <View style={styles.formCard}>
          <Text style={styles.sectionTitle}>Material Details</Text>
          <Text style={styles.sectionDescription}>
            Enter the material and quantity details for this bill.
          </Text>

          <View style={styles.field}>
            <Text style={styles.label}>Material Name</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g. Cement Bags"
              placeholderTextColor="#8C959F"
              value={formData.materialName}
              onChangeText={(val) =>
                handleChange('materialName', val)
              }
            />
          </View>

          <View style={styles.field}>
            <Text style={styles.label}>Quantity</Text>
            <TextInput
              style={styles.input}
              keyboardType="numeric"
              placeholder="e.g. 100"
              placeholderTextColor="#8C959F"
              value={formData.totalQuantity}
              onChangeText={(val) =>
                handleChange('totalQuantity', val)
              }
            />
          </View>

          <View style={styles.field}>
            <Text style={styles.label}>Rate per Unit (PKR)</Text>
            <TextInput
              style={styles.input}
              keyboardType="numeric"
              placeholder="e.g. 500"
              placeholderTextColor="#8C959F"
              value={formData.ratePerUnit}
              onChangeText={(val) =>
                handleChange('ratePerUnit', val)
              }
            />
          </View>

          <View style={styles.field}>
            <Text style={styles.label}>Note (Optional)</Text>
            <TextInput
              style={[styles.input, styles.noteInput]}
              multiline
              textAlignVertical="top"
              placeholder="Any details..."
              placeholderTextColor="#8C959F"
              value={formData.note}
              onChangeText={(val) =>
                handleChange('note', val)
              }
            />
          </View>

          {/* Save Button */}
          <TouchableOpacity
            style={[styles.saveBtn, loading && styles.disabledButton]}
            onPress={handleSave}
            disabled={loading}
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

  supplierCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D1D9E0',
    borderRadius: 6,
    padding: 16,
    marginBottom: 14,
  },

  supplierLabel: {
    color: '#656D76',
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 0.7,
    marginBottom: 6,
  },

  supplierName: {
    color: '#1F2328',
    fontSize: 16,
    fontWeight: '600',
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
  },

  noteInput: {
    height: 90,
    paddingTop: 12,
  },

  saveBtn: {
    backgroundColor: '#1F883D',
    paddingVertical: 14,
    borderRadius: 6,
    alignItems: 'center',
    marginTop: 12,
  },

  disabledButton: {
    opacity: 0.7,
  },

  saveBtnText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 14,
  },
});