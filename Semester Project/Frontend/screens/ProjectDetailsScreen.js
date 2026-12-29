import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator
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
};

export default function ProjectDetailsScreen({ route, navigation }) {
  const { project } = route.params;
  const [heads, setHeads] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchHeads = async () => {
    try {
      const response = await api.get(`/projects/${project._id}/heads`);
      setHeads(response.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      fetchHeads();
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

        <Text style={styles.headerTitle} numberOfLines={1}>
          {project.name}
        </Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Section Header */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Expense Heads</Text>

          <TouchableOpacity
            style={styles.addBtn}
            onPress={() =>
              navigation.navigate('AddHead', {
                projectId: project._id
              })
            }
            activeOpacity={0.7}
          >
            <Text style={styles.addBtnText}>+ Add Head</Text>
          </TouchableOpacity>
        </View>

        {/* Loading */}
        {loading ? (
          <ActivityIndicator
            color={COLORS.green}
            size="large"
            style={styles.loader}
          />
        ) : heads.length === 0 ? (
          <Text style={styles.emptyText}>
            Abhi koi expense head add nahi kiya gaya.
          </Text>
        ) : (
          heads.map((head) => (
            <TouchableOpacity
              key={head._id}
              style={styles.card}
              onPress={() =>
                navigation.navigate('HeadDetails', { head: head })
              }
              activeOpacity={0.7}
            >
              <View style={styles.cardContent}>
                <Text style={styles.name}>{head.name}</Text>

                <Text style={styles.type}>
                  {head.type.replace('_', ' ').toUpperCase()}
                </Text>

                <Text style={styles.total}>
                  Total: PKR {head.totalAmount?.toLocaleString() || 0}
                </Text>
              </View>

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
    flex: 1,
    color: COLORS.text,
    fontSize: 20,
    fontWeight: '600',
  },

  scrollContent: {
    padding: 16,
    paddingBottom: 30,
  },

  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.text,
  },

  addBtn: {
    backgroundColor: COLORS.green,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 6,
  },

  addBtnText: {
    color: COLORS.surface,
    fontWeight: '600',
    fontSize: 13,
  },

  loader: {
    marginTop: 30,
  },

  emptyText: {
    color: COLORS.secondary,
    marginTop: 10,
    fontSize: 14,
  },

  card: {
    backgroundColor: COLORS.surface,
    padding: 16,
    borderRadius: 6,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  cardContent: {
    flex: 1,
  },

  name: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.text,
  },

  type: {
    fontSize: 12,
    color: COLORS.secondary,
    marginTop: 5,
  },

  total: {
    fontSize: 13,
    color: COLORS.green,
    fontWeight: '600',
    marginTop: 6,
  },

  arrow: {
    fontSize: 24,
    color: COLORS.secondary,
    marginLeft: 10,
  },
});