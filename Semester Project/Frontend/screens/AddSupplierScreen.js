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

export default function AddSupplierScreen({ navigation }) {
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    email: '',
  });

  const handleChange = (name, value) => {
    setFormData({ ...formData, [name]: value });
  };

  const handleSave = async () => {
    if (!formData.name) {
      Alert.alert('Error', 'Supplier ka naam zaroori hai!');
      return;
    }

    setLoading(true);

    try {
      await api.post('/suppliers', formData);
      Alert.alert('Success', 'Supplier add ho gaya!');
      navigation.goBack();
    } catch (error) {
      Alert.alert(
        'Error',
        error.response?.data?.message || 'Supplier add nahi ho saka.'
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

        <Text style={styles.headerTitle}>Add Supplier</Text>
      </View>

      <ScrollView
        contentContainerStyle={styles.form}
        showsVerticalScrollIndicator={false}
      >
        {/* Form Card */}
        <View style={styles.formCard}>
          <Text style={styles.sectionTitle}>Supplier Information</Text>
          <Text style={styles.sectionDescription}>
            Enter the supplier's contact details.
          </Text>

          {/* Supplier Name */}
          <View style={styles.field}>
            <Text style={styles.label}>Supplier Name</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g. Ali Traders"
              placeholderTextColor="#8C959F"
              value={formData.name}
              onChangeText={(val) => handleChange('name', val)}
            />
          </View>

          {/* Phone */}
          <View style={styles.field}>
            <Text style={styles.label}>Phone</Text>
            <TextInput
              style={styles.input}
              placeholder="03XX XXXXXXX"
              placeholderTextColor="#8C959F"
              keyboardType="phone-pad"
              value={formData.phone}
              onChangeText={(val) => handleChange('phone', val)}
            />
          </View>

          {/* Address */}
          <View style={styles.field}>
            <Text style={styles.label}>Address</Text>
            <TextInput
              style={styles.input}
              placeholder="Street, city"
              placeholderTextColor="#8C959F"
              value={formData.address}
              onChangeText={(val) => handleChange('address', val)}
            />
          </View>

          {/* Email */}
          <View style={styles.field}>
            <Text style={styles.label}>Email</Text>
            <TextInput
              style={styles.input}
              placeholder="email@example.com"
              placeholderTextColor="#8C959F"
              keyboardType="email-address"
              value={formData.email}
              onChangeText={(val) => handleChange('email', val)}
              autoCapitalize="none"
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
              <Text style={styles.saveBtnText}>Save Supplier</Text>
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