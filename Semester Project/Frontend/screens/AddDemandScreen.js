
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

export default function AddDemandScreen({ navigation }) {
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    quotationAmount: '',
    department: '',
  });

  const handleChange = (name, value) => {
    setFormData({ ...formData, [name]: value });
  };

  const handleSave = async () => {
    if (!formData.title || !formData.description) {
      Alert.alert('Error', 'Title aur Description zaroori hain!');
      return;
    }

    setLoading(true);

    try {
      await api.post('/demands', formData);
      Alert.alert('Success', 'Demand add ho gayi!');
      navigation.goBack();
    } catch (error) {
      Alert.alert(
        'Error',
        error.response?.data?.message || 'Demand add nahi ho saki.'
      );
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

        <Text style={styles.headerTitle}>Generate Demand</Text>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.pageHeading}>
          <Text style={styles.title}>New Demand</Text>
          <Text style={styles.subtitle}>
            Submit a new department requirement.
          </Text>
        </View>

        <View style={styles.formCard}>
          <Text style={styles.sectionTitle}>Demand Information</Text>

          <View style={styles.divider} />

          <Text style={styles.label}>Demand Title *</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g. Laptops for Staff"
            placeholderTextColor="#8C959F"
            value={formData.title}
            onChangeText={(val) => handleChange('title', val)}
          />

          <Text style={styles.label}>Description *</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            multiline
            textAlignVertical="top"
            placeholder="Enter demand details..."
            placeholderTextColor="#8C959F"
            value={formData.description}
            onChangeText={(val) => handleChange('description', val)}
          />

          <Text style={styles.label}>Quotation Amount (PKR)</Text>
          <TextInput
            style={styles.input}
            keyboardType="numeric"
            placeholder="e.g. 250000"
            placeholderTextColor="#8C959F"
            value={formData.quotationAmount}
            onChangeText={(val) => handleChange('quotationAmount', val)}
          />

          <Text style={styles.label}>Department</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g. IT"
            placeholderTextColor="#8C959F"
            value={formData.department}
            onChangeText={(val) => handleChange('department', val)}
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
              <Text style={styles.saveBtnText}>Save Demand</Text>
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
    height: 100,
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
