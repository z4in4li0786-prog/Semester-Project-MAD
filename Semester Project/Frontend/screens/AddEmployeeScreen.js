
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

const FormField = ({
  label,
  placeholder,
  value,
  onChangeText,
  error,
  keyboardType = 'default',
  secureTextEntry = false,
  autoCapitalize = 'sentences',
}) => (
  <View style={styles.fieldContainer}>
    <Text style={styles.label}>{label}</Text>
    <TextInput
      style={[styles.input, error && styles.inputError]}
      placeholder={placeholder}
      placeholderTextColor="#8C959F"
      value={value}
      onChangeText={onChangeText}
      keyboardType={keyboardType}
      secureTextEntry={secureTextEntry}
      autoCapitalize={autoCapitalize}
      autoCorrect={false}
    />
    {error ? <Text style={styles.errorText}>{error}</Text> : null}
  </View>
);

export default function AddEmployeeScreen({ navigation }) {
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const [formData, setFormData] = useState({
    name: '',
    cnic: '',
    phone: '',
    address: '',
    jobTitle: '',
    employeeCode: '',
    joiningDate: '',
    basicSalary: '',
    username: '',
    email: '',
    password: '',
  });

  const handleChange = (name, value) => {
    setFormData((current) => ({
      ...current,
      [name]: value,
    }));

    setErrors((current) => ({
      ...current,
      [name]: undefined,
    }));
  };

  const handleSave = async () => {
    const nextErrors = {};

    if (!formData.name.trim()) {
      nextErrors.name = 'Full name zaroori hai.';
    }

    const cnicDigits = formData.cnic.replace(/\D/g, '');

    if (!cnicDigits) {
      nextErrors.cnic = 'CNIC zaroori hai.';
    } else if (cnicDigits.length !== 13) {
      nextErrors.cnic = 'CNIC exactly 13 digits ka hona chahiye.';
    }

    if (
      formData.phone &&
      !/^\+?[0-9 -]{7,15}$/.test(formData.phone)
    ) {
      nextErrors.phone = 'Phone number format theek nahi hai.';
    }

    if (
      formData.email &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {
      nextErrors.email = 'Valid email address daalein.';
    }

    if (!formData.username.trim()) {
      nextErrors.username = 'Username zaroori hai.';
    }

    if (!formData.password) {
      nextErrors.password = 'Password zaroori hai.';
    } else if (formData.password.length < 4) {
      nextErrors.password =
        'Password kam az kam 4 characters ka hona chahiye.';
    }

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setLoading(true);

    try {
      await api.post('/employees', formData);

      Alert.alert(
        'Success',
        'Employee successfully add ho gaya!'
      );

      navigation.goBack();
    } catch (error) {
      const errorMsg =
        error.response?.data?.message ||
        'Employee add nahi ho saka. Data check karein.';

      Alert.alert('Error', errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Text style={styles.backIcon}>‹</Text>
          <Text style={styles.backText}>Back</Text>
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Add Employee</Text>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        {/* Page Heading */}
        <View style={styles.pageHeading}>
          <Text style={styles.pageTitle}>New Employee</Text>
          <Text style={styles.subtitle}>
            Add employee information and create a login account.
          </Text>
        </View>

        {/* Photo Placeholder */}
        <View style={styles.photoContainer}>
          <View style={styles.photoCircle}>
            <Text style={styles.photoIcon}>+</Text>
          </View>
          <Text style={styles.photoText}>Employee photo</Text>
          <Text style={styles.photoHint}>Photo upload not configured</Text>
        </View>

        {/* Personal Information */}
        <View style={styles.formCard}>
          <Text style={styles.sectionTitle}>
            Personal Information
          </Text>

          <View style={styles.divider} />

          <FormField
            label="Full Name *"
            placeholder="e.g. Ahmed Khan"
            value={formData.name}
            onChangeText={(val) => handleChange('name', val)}
            error={errors.name}
          />

          <View style={styles.row}>
            <View style={styles.halfWidth}>
              <FormField
                label="CNIC *"
                placeholder="00000-0000000-0"
                value={formData.cnic}
                onChangeText={(val) => handleChange('cnic', val)}
                keyboardType="numeric"
                error={errors.cnic}
              />
            </View>

            <View style={styles.halfWidth}>
              <FormField
                label="Phone"
                placeholder="03XX XXXXXXX"
                value={formData.phone}
                onChangeText={(val) => handleChange('phone', val)}
                keyboardType="phone-pad"
                error={errors.phone}
              />
            </View>
          </View>

          <FormField
            label="Address"
            placeholder="Street, city"
            value={formData.address}
            onChangeText={(val) => handleChange('address', val)}
          />
        </View>

        {/* Employment Details */}
        <View style={styles.formCard}>
          <Text style={styles.sectionTitle}>
            Employment Details
          </Text>

          <View style={styles.divider} />

          <View style={styles.row}>
            <View style={styles.halfWidth}>
              <FormField
                label="Job Title"
                placeholder="e.g. Accountant"
                value={formData.jobTitle}
                onChangeText={(val) => handleChange('jobTitle', val)}
              />
            </View>

            <View style={styles.halfWidth}>
              <FormField
                label="Employee ID"
                placeholder="EMP-000"
                value={formData.employeeCode}
                onChangeText={(val) => handleChange('employeeCode', val)}
              />
            </View>
          </View>

          <FormField
            label="Joining Date"
            placeholder="YYYY-MM-DD"
            value={formData.joiningDate}
            onChangeText={(val) => handleChange('joiningDate', val)}
          />

          <FormField
            label="Basic Salary (PKR)"
            placeholder="50000"
            value={formData.basicSalary}
            onChangeText={(val) => handleChange('basicSalary', val)}
            keyboardType="numeric"
          />
        </View>

        {/* Login Account */}
        <View style={styles.formCard}>
          <Text style={styles.sectionTitle}>
            Login Account
          </Text>

          <View style={styles.divider} />

          <FormField
            label="Username *"
            placeholder="Choose a username"
            value={formData.username}
            onChangeText={(val) => handleChange('username', val)}
            autoCapitalize="none"
            error={errors.username}
          />

          <FormField
            label="Email"
            placeholder="name@company.com"
            value={formData.email}
            onChangeText={(val) => handleChange('email', val)}
            keyboardType="email-address"
            autoCapitalize="none"
            error={errors.email}
          />

          <FormField
            label="Password *"
            placeholder="Create a password"
            value={formData.password}
            onChangeText={(val) => handleChange('password', val)}
            secureTextEntry
            autoCapitalize="none"
            error={errors.password}
          />
        </View>

        {/* Save Button */}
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
            <Text style={styles.saveBtnText}>
              Save Employee
            </Text>
          )}
        </TouchableOpacity>

        <Text style={styles.footerText}>
          Fields marked with * are required.
        </Text>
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
    backgroundColor: '#F6F8FA',
    borderBottomWidth: 1,
    borderBottomColor: '#D1D9E0',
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
    padding: 16,
    paddingBottom: 40,
  },

  pageHeading: {
    marginBottom: 20,
  },

  pageTitle: {
    fontSize: 22,
    fontWeight: '600',
    color: '#24292F',
    marginBottom: 5,
  },

  subtitle: {
    fontSize: 13,
    color: '#57606A',
    lineHeight: 19,
  },

  photoContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },

  photoCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: '#F6F8FA',
    borderWidth: 1,
    borderColor: '#D1D9E0',
    alignItems: 'center',
    justifyContent: 'center',
  },

  photoIcon: {
    fontSize: 30,
    color: '#57606A',
  },

  photoText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#0969DA',
    marginTop: 8,
  },

  photoHint: {
    fontSize: 11,
    color: '#8C959F',
    marginTop: 3,
  },

  formCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D1D9E0',
    borderRadius: 8,
    padding: 14,
    marginBottom: 16,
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

  fieldContainer: {
    flex: 1,
    marginBottom: 10,
  },

  label: {
    fontSize: 12,
    fontWeight: '600',
    color: '#24292F',
    marginBottom: 6,
  },

  input: {
    minHeight: 40,
    borderWidth: 1,
    borderColor: '#D1D9E0',
    borderRadius: 6,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 10,
    paddingVertical: 8,
    fontSize: 13,
    color: '#24292F',
  },

  inputError: {
    borderColor: '#CF222E',
  },

  errorText: {
    fontSize: 11,
    color: '#CF222E',
    marginTop: 4,
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
  },

  halfWidth: {
    width: '48%',
  },

  saveBtn: {
    height: 44,
    backgroundColor: '#1F883D',
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
  },

  disabledBtn: {
    opacity: 0.7,
  },

  saveBtnText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },

  footerText: {
    textAlign: 'center',
    fontSize: 11,
    color: '#57606A',
    marginTop: 12,
  },
});
