import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
  RefreshControl,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import api from '../services/api';
import { SkeletonCard } from '../components/Skeleton';

const COLORS = {
  background: '#F6F8FA',
  surface: '#FFFFFF',
  border: '#D1D9E0',
  text: '#1F2328',
  secondary: '#656D76',
  placeholder: '#8C959F',
  primary: '#1F883D',
  primaryLight: '#DAFBE1',
};

export default function EmployeesScreen({ navigation }) {
  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // Fetch employees from backend
  const fetchEmployees = async (searchQuery = '') => {
    setLoading(true);
    try {
      const response = await api.get(`/employees?search=${searchQuery}`);
      setEmployees(response.data);
    } catch (error) {
      Alert.alert(
        'Error',
        'Employees load nahi ho sake. Check karein backend chal raha hai.'
      );
    } finally {
      setLoading(false);
    }
  };

  // Initial screen load
  useEffect(() => {
    fetchEmployees();
  }, []);

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchEmployees(search);
    setRefreshing(false);
  };

  // Search employees
  const handleSearch = (text) => {
    setSearch(text);
    fetchEmployees(text);
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerSub}>ADMIN</Text>

        <View style={styles.headerRow}>
          <Text style={styles.headerTitle}>Employees</Text>

          <TouchableOpacity
            style={styles.addBtn}
            onPress={() => navigation.navigate('Add')}
            activeOpacity={0.8}
          >
            <Text style={styles.addBtnText}>+ Add Employee</Text>
          </TouchableOpacity>
        </View>

        {/* Search */}
        <View style={styles.searchContainer}>
          <Text style={styles.searchIcon}>⌕</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Search by name or job title"
            placeholderTextColor={COLORS.placeholder}
            value={search}
            onChangeText={handleSearch}
          />
        </View>
      </View>

      {/* Filter Chips - visual only, same as original */}
      <View style={styles.filterRow}>
        <TouchableOpacity style={styles.activeChip}>
          <Text style={styles.activeChipText}>All</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.chip}>
          <Text style={styles.chipText}>Job title</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.chip}>
          <Text style={styles.chipText}>Newest</Text>
        </TouchableOpacity>
      </View>

      {/* Employee List */}
      {loading ? (
        <View style={styles.loadingContainer}>
          <SkeletonCard />
          <SkeletonCard />
          <SkeletonCard />
        </View>
      ) : (
        <ScrollView
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              tintColor={COLORS.primary}
            />
          }
        >
          {employees.length === 0 ? (
            <Text style={styles.emptyText}>
              Koi employee nahi mila.
            </Text>
          ) : (
            employees.map((emp) => {
              const initials = (emp.name || '?')
                .split(' ')
                .map(n => n[0])
                .join('')
                .substring(0, 2)
                .toUpperCase();

              return (
                <TouchableOpacity
                  key={emp._id}
                  onPress={() => navigation.navigate('Detail', { emp })}
                  activeOpacity={0.7}
                  style={styles.card}
                >
                  <View style={styles.avatar}>
                    <Text style={styles.avatarText}>{initials}</Text>
                  </View>

                  <View style={styles.cardInfo}>
                    <Text style={styles.cardName}>
                      {emp.name}
                    </Text>
                    <Text style={styles.cardRole}>
                      {emp.jobTitle}
                    </Text>
                  </View>

                  <Text style={styles.arrow}>›</Text>
                </TouchableOpacity>
              );
            })
          )}
        </ScrollView>
      )}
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
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 18,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },

  headerSub: {
    color: COLORS.secondary,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.8,
  },

  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 14,
  },

  headerTitle: {
    color: COLORS.text,
    fontSize: 26,
    fontWeight: '700',
  },

  addBtn: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 13,
    paddingVertical: 10,
    borderRadius: 6,
  },

  addBtnText: {
    color: COLORS.surface,
    fontSize: 12,
    fontWeight: '700',
  },

  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 6,
    paddingHorizontal: 12,
  },

  searchIcon: {
    fontSize: 22,
    color: COLORS.secondary,
    marginRight: 8,
  },

  searchInput: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 14,
    color: COLORS.text,
  },

  filterRow: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 14,
    gap: 9,
  },

  activeChip: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
  },

  activeChipText: {
    color: COLORS.surface,
    fontSize: 12,
    fontWeight: '700',
  },

  chip: {
    backgroundColor: COLORS.surface,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  chipText: {
    color: COLORS.secondary,
    fontSize: 12,
    fontWeight: '600',
  },

  loadingContainer: {
    padding: 16,
  },

  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 30,
  },

  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 6,
    padding: 14,
    marginBottom: 10,
  },

  avatar: {
    width: 48,
    height: 48,
    borderRadius: 6,
    backgroundColor: COLORS.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
  },

  avatarText: {
    color: COLORS.primary,
    fontWeight: '700',
    fontSize: 17,
  },

  cardInfo: {
    flex: 1,
    marginLeft: 14,
  },

  cardName: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 4,
  },

  cardRole: {
    fontSize: 13,
    color: COLORS.secondary,
  },

  arrow: {
    fontSize: 25,
    color: COLORS.secondary,
    fontWeight: '300',
    marginLeft: 8,
  },

  emptyText: {
    textAlign: 'center',
    color: COLORS.secondary,
    marginTop: 35,
    fontSize: 14,
  },
});