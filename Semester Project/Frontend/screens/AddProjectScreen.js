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

export default function AddProjectScreen({ navigation }) {
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    if (!name) {
      Alert.alert('Error', 'Project ka naam zaroori hai!');
      return;
    }

    setLoading(true);

    try {
      await api.post('/projects', { name });
      Alert.alert('Success', 'Project add ho gaya!');
      navigation.goBack();
    } catch (error) {
      Alert.alert('Error', 'Project add nahi ho saka.');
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

        <Text style={styles.headerTitle}>Add Project</Text>
      </View>

      {/* Form */}
      <View style={styles.form}>
        <View style={styles.formCard}>
          <Text style={styles.sectionTitle}>Project Details</Text>
          <Text style={styles.sectionDescription}>
            Enter the name of the new project.
          </Text>

          <View style={styles.field}>
            <Text style={styles.label}>Project Name</Text>

            <TextInput
              style={styles.input}
              placeholder="e.g. Site A Construction"
              placeholderTextColor="#8C959F"
              value={name}
              onChangeText={setName}
            />
          </View>

          <TouchableOpacity
            style={[styles.saveBtn, loading && styles.disabledButton]}
            onPress={handleSave}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={styles.saveBtnText}>Save Project</Text>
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
  },

  formCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D1D9E0',
    borderRadius: 6,
    padding: 18,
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
    marginBottom: 20,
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
    fontSize: 14,
    color: '#1F2328',
  },

  saveBtn: {
    backgroundColor: '#1F883D',
    paddingVertical: 13,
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