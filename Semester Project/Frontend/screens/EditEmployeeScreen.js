
import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
  ActivityIndicator
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import api from '../services/api';

const COLORS = {
  background: '#F6F8FA',
  white: '#FFFFFF',
  border: '#D1D9E0',
  text: '#1F2328',
  secondary: '#656D76',
  placeholder: '#8C959F',
  green: '#1F883D',
};

export default function EditEmployeeScreen({ route, navigation }) {
  // Pichli screen (Detail) se employee ka data receive karein
  const { emp } = route.params;
  const [loading, setLoading] = useState(false);

  // Form ki state mein purana data daal dein
  const [formData, setFormData] = useState({
    name: emp.name || '',
    cnic: emp.cnic || '',
    phone: emp.phone || '',
    address: emp.address || '',
    jobTitle: emp.jobTitle || '',
    employeeCode: emp.employeeCode || '',
    joiningDate: emp.joiningDate ? emp.joiningDate.split('T')[0] : '',
    basicSalary: emp.basicSalary ? emp.basicSalary.toString() : ''
  });

  const handleChange = (name, value) => {
    setFormData({ ...formData, [name]: value });
  };

  const handleUpdate = async () => {
    setLoading(true);
    try {
      // Backend par PUT request bhejein taake data update ho jaye
      await api.put(`/employees/${emp._id}`, formData);

      Alert.alert("Success", "Employee details update ho gayi!");
      navigation.goBack();

    } catch (error) {
      const errorMsg =
        error.response?.data?.message ||
        "Update nahi ho saka. Check karein data.";

      Alert.alert("Error", errorMsg);
    } finally {
      setLoading(false);
    }
  };

  const renderInput = (
    label,
    field,
    options = {}
  ) => (
    <View style={styles.fieldContainer}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        style={styles.input}
        value={formData[field]}
        onChangeText={(val) => handleChange(field, val)}
        placeholder={label}
        placeholderTextColor={COLORS.placeholder}
        {...options}
      />
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
          activeOpacity={0.7}
        >
          <Text style={styles.backBtn}>‹</Text>
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Edit Employee</Text>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.formCard}>
          <Text style={styles.sectionTitle}>Personal Information</Text>

          {renderInput('Full name', 'name')}

          <View style={styles.row}>
            <View style={styles.halfWidth}>
              {renderInput('CNIC', 'cnic')}
            </View>

            <View style={styles.halfWidth}>
              {renderInput('Phone', 'phone', {
                keyboardType: 'phone-pad',
              })}
            </View>
          </View>

          {renderInput('Address', 'address')}

          <View style={styles.divider} />

          <Text style={styles.sectionTitle}>Employment Details</Text>

          <View style={styles.row}>
            <View style={styles.halfWidth}>
              {renderInput('Job title', 'jobTitle')}
            </View>

            <View style={styles.halfWidth}>
              {renderInput('Employee ID', 'employeeCode')}
            </View>
          </View>

          {renderInput('Joining date', 'joiningDate', {
            placeholder: 'YYYY-MM-DD',
          })}

          {renderInput('Basic Salary', 'basicSalary', {
            keyboardType: 'numeric',
          })}
        </View>

        {/* Update Button */}
        <TouchableOpacity
          style={styles.saveBtn}
          onPress={handleUpdate}
          disabled={loading}
          activeOpacity={0.8}
        >
          {loading ? (
            <ActivityIndicator color={COLORS.white} />
          ) : (
            <Text style={styles.saveBtnText}>
              Update Employee
            </Text>
          )}
        </TouchableOpacity>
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
    backgroundColor: COLORS.white,
    paddingHorizontal: 16,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },

  backButton: {
    marginRight: 12,
    paddingRight: 4,
  },

  backBtn: {
    color: COLORS.text,
    fontSize: 30,
    lineHeight: 34,
  },

  headerTitle: {
    color: COLORS.text,
    fontSize: 20,
    fontWeight: '700',
  },

  scrollContent: {
    padding: 16,
    paddingBottom: 40,
  },

  formCard: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 6,
    padding: 16,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 18,
  },

  fieldContainer: {
    marginBottom: 16,
  },

  label: {
    color: COLORS.text,
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 7,
  },

  input: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 14,
    color: COLORS.text,
    minHeight: 46,
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
  },

  halfWidth: {
    width: '48%',
  },

  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginTop: 2,
    marginBottom: 20,
  },

  saveBtn: {
    backgroundColor: COLORS.green,
    padding: 15,
    borderRadius: 6,
    alignItems: 'center',
    marginTop: 18,
  },

  saveBtnText: {
    color: COLORS.white,
    fontSize: 15,
    fontWeight: '600',
  },
});
