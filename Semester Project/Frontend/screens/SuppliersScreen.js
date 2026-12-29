import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import api from '../services/api';

const COLORS = {
  background: '#F6F8FA',
  surface: '#FFFFFF',
  border: '#D1D9E0',
  text: '#1F2328',
  secondary: '#656D76',
  primary: '#1F883D',
  primaryLight: '#DAFBE1',
};

export default function SuppliersScreen({ navigation }) {
  const [suppliers, setSuppliers] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchSuppliers = async () => {
    try {
      const response = await api.get('/suppliers');
      setSuppliers(response.data);
    } catch (error) {
      Alert.alert('Error', 'Suppliers load nahi ho sake.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      fetchSuppliers();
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

        <Text style={styles.headerTitle}>Suppliers</Text>

        <TouchableOpacity
          onPress={() => navigation.navigate('AddSupplier')}
          style={styles.addHeaderBtn}
          activeOpacity={0.7}
        >
          <Text style={styles.addHeaderBtnText}>+ Add</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {loading ? (
          <ActivityIndicator
            size="large"
            color={COLORS.primary}
            style={styles.loader}
          />
        ) : suppliers.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>
              Koi supplier nahi mila. Upar "+ Add" daba kar add karein.
            </Text>
          </View>
        ) : (
          suppliers.map((sup) => (
            <TouchableOpacity
              key={sup._id}
              style={styles.card}
              onPress={() =>
                navigation.navigate('SupplierDetails', { supplier: sup })
              }
              activeOpacity={0.7}
            >
              <View style={styles.iconBox}>
                <Text style={styles.supplierIcon}>🏢</Text>
              </View>

              <View style={styles.info}>
                <Text style={styles.name}>{sup.name}</Text>

                <Text style={styles.detail}>
                  {sup.phone || 'No phone'}
                </Text>

                <Text style={styles.balance}>
                  Balance: PKR {sup.balance?.toLocaleString() || 0}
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
    marginRight: 14,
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

  addHeaderBtn: {
    backgroundColor: COLORS.primary,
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

  emptyContainer: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 6,
    padding: 20,
    marginTop: 8,
  },

  emptyText: {
    textAlign: 'center',
    color: COLORS.secondary,
    fontSize: 14,
    lineHeight: 21,
  },

  card: {
    backgroundColor: COLORS.surface,
    padding: 16,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },

  iconBox: {
    width: 48,
    height: 48,
    backgroundColor: COLORS.primaryLight,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },

  supplierIcon: {
    fontSize: 20,
  },

  info: {
    flex: 1,
  },

  name: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.text,
  },

  detail: {
    fontSize: 13,
    color: COLORS.secondary,
    marginTop: 4,
  },

  balance: {
    fontSize: 13,
    color: COLORS.primary,
    marginTop: 6,
    fontWeight: '600',
  },

  arrow: {
    fontSize: 25,
    color: COLORS.secondary,
    marginLeft: 8,
  },
});