import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  Alert
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import api from '../services/api';

const COLORS = {
  background: '#F6F8FA',
  surface: '#FFFFFF',
  border: '#D1D9E0',
  text: '#1F2328',
  secondary: '#656D76',
  green: '#1F883D',
  greenLight: '#DAFBE1',
};

export default function ProjectsScreen({ navigation }) {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchProjects = async () => {
    try {
      const response = await api.get('/projects');
      setProjects(response.data);
    } catch (error) {
      Alert.alert("Error", "Projects load nahi ho sake.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      fetchProjects();
    });

    return unsubscribe;
  }, [navigation]);

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Text style={styles.backBtn}>‹</Text>
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Projects</Text>

        <TouchableOpacity
          onPress={() => navigation.navigate('AddProject')}
          style={styles.addHeaderBtn}
          activeOpacity={0.7}
        >
          <Text style={styles.addHeaderBtnText}>+ Add</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {loading ? (
          <ActivityIndicator
            size="large"
            color={COLORS.green}
            style={styles.loader}
          />
        ) : projects.length === 0 ? (
          <Text style={styles.emptyText}>
            Koi project nahi hai. Upar "+ Add" daba kar add karein.
          </Text>
        ) : (
          projects.map((proj) => (
            <TouchableOpacity
              key={proj._id}
              style={styles.card}
              onPress={() =>
                navigation.navigate('ProjectDetails', { project: proj })
              }
              activeOpacity={0.7}
            >
              <View style={styles.iconBox}>
                <Text style={styles.projectIcon}>🏗️</Text>
              </View>

              <Text style={styles.name}>{proj.name}</Text>

              <Text style={styles.arrow}>›</Text>
            </TouchableOpacity>
          ))
        )}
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
    backgroundColor: COLORS.surface,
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
    fontSize: 32,
    lineHeight: 36,
  },

  headerTitle: {
    color: COLORS.text,
    fontSize: 20,
    fontWeight: '600',
    flex: 1,
  },

  addHeaderBtn: {
    backgroundColor: COLORS.green,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 6,
  },

  addHeaderBtnText: {
    color: COLORS.surface,
    fontWeight: '600',
    fontSize: 14,
  },

  scrollContent: {
    padding: 16,
    paddingBottom: 30,
  },

  loader: {
    marginTop: 30,
  },

  emptyText: {
    textAlign: 'center',
    color: COLORS.secondary,
    marginTop: 24,
    fontSize: 14,
    lineHeight: 21,
  },

  card: {
    backgroundColor: COLORS.surface,
    padding: 14,
    borderRadius: 6,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  iconBox: {
    width: 40,
    height: 40,
    backgroundColor: COLORS.greenLight,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },

  projectIcon: {
    fontSize: 20,
  },

  name: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.text,
    flex: 1,
  },

  arrow: {
    fontSize: 24,
    color: COLORS.secondary,
    marginLeft: 8,
  },
});