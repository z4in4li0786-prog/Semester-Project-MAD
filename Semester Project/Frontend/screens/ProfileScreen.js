import React, { useEffect, useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  Alert
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';

const COLORS = {
  background: '#F6F8FA',
  surface: '#FFFFFF',
  border: '#D1D9E0',
  text: '#1F2328',
  secondary: '#656D76',
  green: '#1F883D',
  red: '#CF222E',
  greenLight: '#DAFBE1',
};

export default function ProfileScreen({ navigation }) {
  const [role, setRole] = useState('Administrator');
  const [name, setName] = useState('Admin');

  useEffect(() => {
    Promise.all([
      AsyncStorage.getItem('role'),
      AsyncStorage.getItem('username')
    ]).then(([storedRole, storedName]) => {
      if (storedRole) {
        setRole(storedRole === 'admin' ? 'Administrator' : 'Employee');
      }
      if (storedName) setName(storedName);
    }).catch((error) => {
      console.warn('Profile data could not be loaded:', error);
    });
  }, []);

  const handleLogout = async () => {
    try {
      await AsyncStorage.removeItem('token');
      await AsyncStorage.removeItem('role');
      await AsyncStorage.removeItem('username');

      Alert.alert("Logged Out", "Aap successfully logout ho gaye hain.");
      navigation.replace('Login');
    } catch (error) {
      Alert.alert("Error", "Logout nahi ho saka.");
    }
  };

  const renderMenuItem = (title, onPress, isLast = false) => (
    <>
      <TouchableOpacity
        style={styles.menuItem}
        onPress={onPress}
        activeOpacity={0.7}
      >
        <Text style={styles.menuText}>{title}</Text>
        <Text style={styles.arrow}>›</Text>
      </TouchableOpacity>

      {!isLast && <View style={styles.divider} />}
    </>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Profile Header */}
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {name.slice(0, 2).toUpperCase()}
          </Text>
        </View>

        <View style={styles.profileInfo}>
          <Text style={styles.name}>{name}</Text>
          <Text style={styles.role}>{role}</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Management Menu */}
        <Text style={styles.sectionTitle}>Management</Text>

        <View style={styles.menuCard}>
          {renderMenuItem(
            'Manage Demands',
            () => navigation.navigate('Demands')
          )}

          {renderMenuItem(
            'Manage Suppliers',
            () => navigation.navigate('Suppliers')
          )}

          {renderMenuItem(
            'Manage Projects',
            () => navigation.navigate('Projects'),
            true
          )}
        </View>

        {/* General Menu */}
        <Text style={styles.sectionTitle}>General</Text>

        <View style={styles.menuCard}>
          {renderMenuItem('Settings', undefined)}
          {renderMenuItem('Change password', undefined, true)}
        </View>

        {/* Logout */}
        <TouchableOpacity
          style={styles.logoutBtn}
          onPress={handleLogout}
          activeOpacity={0.7}
        >
          <Text style={styles.logoutText}>Log out</Text>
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
    backgroundColor: COLORS.surface,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },

  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: COLORS.greenLight,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },

  avatarText: {
    color: COLORS.green,
    fontSize: 22,
    fontWeight: '700',
  },

  profileInfo: {
    flex: 1,
  },

  name: {
    color: COLORS.text,
    fontSize: 20,
    fontWeight: '600',
  },

  role: {
    color: COLORS.secondary,
    fontSize: 14,
    marginTop: 4,
  },

  scrollContent: {
    padding: 16,
    paddingBottom: 30,
  },

  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.secondary,
    marginTop: 12,
    marginBottom: 10,
  },

  menuCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 12,
    marginBottom: 16,
  },

  menuItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 17,
    paddingHorizontal: 6,
  },

  menuText: {
    fontSize: 15,
    color: COLORS.text,
    fontWeight: '500',
  },

  arrow: {
    fontSize: 23,
    color: COLORS.secondary,
  },

  divider: {
    height: 1,
    backgroundColor: COLORS.border,
  },

  logoutBtn: {
    marginTop: 16,
    borderWidth: 1,
    borderColor: COLORS.red,
    padding: 15,
    borderRadius: 6,
    alignItems: 'center',
    backgroundColor: COLORS.surface,
  },

  logoutText: {
    color: COLORS.red,
    fontSize: 15,
    fontWeight: '600',
  },
});