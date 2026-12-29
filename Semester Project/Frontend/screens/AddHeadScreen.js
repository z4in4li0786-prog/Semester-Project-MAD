
import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import api from '../services/api';

export default function AddHeadScreen({ route, navigation }) {
  const { projectId } = route.params;
  const [name, setName] = useState('');
  const [type, setType] = useState('daily_expense');
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    if (!name) {
      Alert.alert('Error', 'Head ka naam zaroori hai!');
      return;
    }

    setLoading(true);

    try {
      await api.post(`/projects/${projectId}/heads`, { name, type });
      Alert.alert('Success', 'Head add ho gaya!');
      navigation.goBack();
    } catch (error) {
      Alert.alert('Error', 'Head add nahi ho saka.');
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

        <Text style={styles.headerTitle}>Add Expense Head</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.pageHeading}>
          <Text style={styles.title}>New Expense Head</Text>
          <Text style={styles.subtitle}>
            Create an expense category for this project.
          </Text>
        </View>

        <View style={styles.formCard}>
          <Text style={styles.sectionTitle}>Head Information</Text>

          <View style={styles.divider} />

          <Text style={styles.label}>Head Name *</Text>

          <TextInput
            style={styles.input}
            placeholder="e.g. Daily Expense, Supplier"
            placeholderTextColor="#8C959F"
            value={name}
            onChangeText={setName}
          />

          <Text style={styles.label}>Expense Type</Text>

          <View style={styles.typeRow}>
            <TouchableOpacity
              style={[
                styles.typeBtn,
                type === 'daily_expense' && styles.activeType,
              ]}
              onPress={() => setType('daily_expense')}
              activeOpacity={0.8}
            >
              <Text
                style={[
                  styles.typeText,
                  type === 'daily_expense' && styles.activeTypeText,
                ]}
              >
                Daily Expense
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.typeBtn,
                type === 'supplier' && styles.activeType,
              ]}
              onPress={() => setType('supplier')}
              activeOpacity={0.8}
            >
              <Text
                style={[
                  styles.typeText,
                  type === 'supplier' && styles.activeTypeText,
                ]}
              >
                Supplier
              </Text>
            </TouchableOpacity>
          </View>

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
              <Text style={styles.saveBtnText}>Save Head</Text>
            )}
          </TouchableOpacity>
        </View>
      </View>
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

  content: {
    padding: 20,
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
    lineHeight: 19,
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
    height: 42,
    borderWidth: 1,
    borderColor: '#D1D9E0',
    borderRadius: 6,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 12,
    fontSize: 14,
    color: '#24292F',
  },

  typeRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 4,
    marginBottom: 12,
  },

  typeBtn: {
    flex: 1,
    minHeight: 42,
    paddingHorizontal: 8,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#D1D9E0',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },

  activeType: {
    backgroundColor: '#DAFBE1',
    borderColor: '#1F883D',
  },

  typeText: {
    color: '#57606A',
    fontSize: 12,
    fontWeight: '600',
  },

  activeTypeText: {
    color: '#1A7F37',
  },

  saveBtn: {
    height: 42,
    backgroundColor: '#1F883D',
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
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
