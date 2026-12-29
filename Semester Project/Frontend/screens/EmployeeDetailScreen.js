import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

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

export default function EmployeeDetailScreen({ route, navigation }) {
  const emp = route.params?.emp || {};

  const initials = emp.name
    ? emp.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase()
    : 'NA';

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  };

  // Time since joining
  const getTimeSinceJoining = (dateString) => {
    if (!dateString) return '';

    const joinDate = new Date(dateString);
    const today = new Date();

    let years = today.getFullYear() - joinDate.getFullYear();
    let months = today.getMonth() - joinDate.getMonth();
    let days = today.getDate() - joinDate.getDate();

    if (days < 0) {
      months -= 1;
      const lastMonth = new Date(today.getFullYear(), today.getMonth(), 0);
      days += lastMonth.getDate();
    }

    if (months < 0) {
      years -= 1;
      months += 12;
    }

    return `${years}y ${months}m ${days}d`;
  };

  const handleAction = (screenName) => {
    if (screenName === 'Edit') {
      navigation.navigate('Edit', { emp: emp });
    } else {
      navigation.navigate(screenName, {
        employeeId: emp._id,
        isAdminView: true,
      });
    }
  };

  const renderDetail = (label, value, extra = null) => (
    <View style={styles.detailRow}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.valueContainer}>
        <Text style={styles.value}>{value}</Text>
        {extra}
      </View>
    </View>
  );

  const actions = [
    { label: 'Edit', icon: '✏️', screen: 'Edit' },
    { label: 'Docs', icon: '📄', screen: 'Documents' },
    { label: 'Att.', icon: '📅', screen: 'Attendance' },
    { label: 'Pay', icon: '💳', screen: 'Payments' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Text style={styles.backBtn}>‹</Text>
        </TouchableOpacity>

        <View style={styles.profileRow}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{initials}</Text>
          </View>

          <View style={styles.profileInfo}>
            <Text style={styles.name}>
              {emp.name || 'Employee Name'}
            </Text>
            <Text style={styles.role}>
              {emp.jobTitle || 'Job Title'} · ID {emp.employeeCode || 'EMP-000'}
            </Text>
          </View>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.actionRow}>
          {actions.map((action) => (
            <TouchableOpacity
              key={action.label}
              style={styles.actionBtn}
              onPress={() => handleAction(action.screen)}
              activeOpacity={0.7}
            >
              <Text style={styles.actionIcon}>{action.icon}</Text>
              <Text style={styles.actionText}>{action.label}</Text>
            </TouchableOpacity>
          ))}

          <TouchableOpacity
            style={styles.actionBtn}
            onPress={() =>
              navigation.navigate('EmployeeLoan', {
                employeeId: emp._id,
                empName: emp.name,
              })
            }
            activeOpacity={0.7}
          >
            <Text style={styles.actionIcon}>💰</Text>
            <Text style={styles.actionText}>Loan</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.detailsCard}>
          <View style={styles.sectionHeader}>
            <Text style={styles.detailsTitle}>Employee details</Text>
            <Text style={styles.sectionSubtitle}>Personal information</Text>
          </View>

          {renderDetail('CNIC', emp.cnic || 'N/A')}
          <View style={styles.divider} />

          {renderDetail('Phone', emp.phone || 'N/A')}
          <View style={styles.divider} />

          {renderDetail('Address', emp.address || 'N/A')}
          <View style={styles.divider} />

          {renderDetail('Job title', emp.jobTitle || 'N/A')}
          <View style={styles.divider} />

          {renderDetail(
            'Joining date',
            formatDate(emp.joiningDate),
            <Text style={styles.duration}>
              ({getTimeSinceJoining(emp.joiningDate)} ago)
            </Text>
          )}
          <View style={styles.divider} />

          {renderDetail(
            'Basic salary',
            `PKR ${emp.basicSalary ? emp.basicSalary.toLocaleString() : 'N/A'}`
          )}
        </View>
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
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },

  backButton: {
    alignSelf: 'flex-start',
    marginBottom: 12,
  },

  backBtn: {
    color: COLORS.text,
    fontSize: 32,
    lineHeight: 36,
  },

  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  avatar: {
    width: 64,
    height: 64,
    borderRadius: 8,
    backgroundColor: COLORS.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 15,
  },

  avatarText: {
    color: COLORS.primary,
    fontSize: 23,
    fontWeight: '700',
  },

  profileInfo: {
    flex: 1,
  },

  name: {
    color: COLORS.text,
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 5,
  },

  role: {
    color: COLORS.secondary,
    fontSize: 13,
  },

  scrollContent: {
    padding: 16,
    paddingBottom: 30,
  },

  actionRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 20,
    gap: 10,
  },

  actionBtn: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 6,
    width: '18%',
    minWidth: 58,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },

  actionIcon: {
    fontSize: 20,
    marginBottom: 6,
  },

  actionText: {
    fontSize: 11,
    color: COLORS.text,
    fontWeight: '600',
  },

  detailsCard: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 6,
    padding: 16,
  },

  sectionHeader: {
    marginBottom: 10,
  },

  detailsTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 4,
  },

  sectionSubtitle: {
    fontSize: 12,
    color: COLORS.secondary,
  },

  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingVertical: 13,
    gap: 12,
  },

  label: {
    color: COLORS.secondary,
    fontSize: 13,
    flex: 1,
  },

  valueContainer: {
    flex: 1.5,
    alignItems: 'flex-end',
  },

  value: {
    color: COLORS.text,
    fontSize: 13,
    fontWeight: '600',
    textAlign: 'right',
  },

  duration: {
    fontSize: 11,
    color: COLORS.secondary,
    marginTop: 4,
  },

  divider: {
    height: 1,
    backgroundColor: COLORS.border,
  },
});