import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';

import {
  UsersRound,
  CirclePlus,
  UserRound,
  CalendarDays,
  Wallet,
  Files,
} from 'lucide-react-native';

// Screens Import
import Login from './screens/Login';
import EmployeesScreen from './screens/EmployeesScreen';
import AddEmployeeScreen from './screens/AddEmployeeScreen';
import ProfileScreen from './screens/ProfileScreen';
import EmployeeDetailScreen from './screens/EmployeeDetailScreen';
import AttendanceScreen from './screens/AttendanceScreen';
import PaymentsScreen from './screens/PaymentsScreen';
import DocumentsScreen from './screens/DocumentsScreen';
import EditEmployeeScreen from './screens/EditEmployeeScreen';
import AddPaymentScreen from './screens/AddPaymentScreen';
import LoanScreen from './screens/LoanScreen';

// Naye Features ke Imports
import SuppliersScreen from './screens/SuppliersScreen';
import SupplierDetailsScreen from './screens/SupplierDetailsScreen';
import DemandsScreen from './screens/DemandsScreen';
import EmployeeLoanScreen from './screens/EmployeeLoanScreen';

// Naye Forms Imports
import AddSupplierScreen from './screens/AddSupplierScreen';
import AddDemandScreen from './screens/AddDemandScreen';
import AddSupplierPaymentScreen from './screens/AddSupplierPaymentScreen';
import AddSupplierPaymentEntryScreen from './screens/AddSupplierPaymentEntryScreen';

// Projects Features Imports
import ProjectsScreen from './screens/ProjectsScreen';
import AddProjectScreen from './screens/AddProjectScreen';
import ProjectDetailsScreen from './screens/ProjectDetailsScreen';
import AddHeadScreen from './screens/AddHeadScreen';

// Project Bills Imports
import HeadDetailsScreen from './screens/HeadDetailsScreen';
import AddBillScreen from './screens/AddBillScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const COLORS = {
  active: '#0969DA',
  inactive: '#656D76',
  background: '#FFFFFF',
  border: '#D1D9E0',
  black: '#000000',
  darkGreen: '#006400',
};

// Shared bottom navigation styling
const tabScreenOptions = (insets) => ({
  headerShown: false,
  tabBarActiveTintColor: COLORS.active,
  tabBarInactiveTintColor: COLORS.inactive,
  tabBarShowLabel: true,
  tabBarLabelStyle: {
    fontSize: 11,
    fontWeight: '600',
    marginTop: 3,
    marginBottom: 4,
  },
  tabBarIconStyle: {
    marginTop: 5,
  },
  tabBarStyle: {
    backgroundColor: COLORS.background,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    height: 62 + insets.bottom,
    paddingBottom: insets.bottom + 4,
    paddingTop: 2,
    elevation: 0,
    shadowOpacity: 0,
  },
});

// Admin ke liye Bottom Tabs
function AdminTabs() {
  const insets = useSafeAreaInsets();
  return (
    <Tab.Navigator screenOptions={tabScreenOptions(insets)}>
      <Tab.Screen
        name="Employees"
        component={EmployeesScreen}
        options={{
          tabBarIcon: () => (
            <UsersRound
              size={25}
              color={COLORS.darkGreen}
              fill={COLORS.darkGreen}
              strokeWidth={2.5}
            />
          ),
        }}
      />

      <Tab.Screen
        name="Add"
        component={AddEmployeeScreen}
        options={{
          tabBarIcon: () => (
            <CirclePlus
              size={25}
              color={COLORS.black}
              strokeWidth={2.5}
            />
          ),
        }}
      />

      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarIcon: () => (
            <UserRound
              size={25}
              color={COLORS.darkGreen}
              fill={COLORS.darkGreen}
              strokeWidth={2.5}
            />
          ),
        }}
      />
    </Tab.Navigator>
  );
}

// Employee ke liye Bottom Tabs
function EmployeeTabs() {
  const insets = useSafeAreaInsets();
  return (
    <Tab.Navigator screenOptions={tabScreenOptions(insets)}>
      <Tab.Screen
        name="Attendance"
        component={AttendanceScreen}
        options={{
          tabBarIcon: () => (
            <CalendarDays
              size={24}
              color={COLORS.black}
              strokeWidth={2.5}
            />
          ),
        }}
      />

      <Tab.Screen
        name="Payments"
        component={PaymentsScreen}
        options={{
          tabBarIcon: () => (
            <Wallet
              size={24}
              color={COLORS.black}
              strokeWidth={2.5}
            />
          ),
        }}
      />

      <Tab.Screen
        name="Documents"
        component={DocumentsScreen}
        options={{
          tabBarIcon: () => (
            <Files
              size={24}
              color={COLORS.black}
              strokeWidth={2.5}
            />
          ),
        }}
      />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Login" component={Login} />
          <Stack.Screen name="AdminDashboard" component={AdminTabs} />
          <Stack.Screen name="EmployeeDashboard" component={EmployeeTabs} />
          <Stack.Screen name="Detail" component={EmployeeDetailScreen} />

          {/* Purane Routes */}
          <Stack.Screen name="Payments" component={PaymentsScreen} />
          <Stack.Screen name="Attendance" component={AttendanceScreen} />
          <Stack.Screen name="Documents" component={DocumentsScreen} />
          <Stack.Screen name="Edit" component={EditEmployeeScreen} />
          <Stack.Screen name="AddPayment" component={AddPaymentScreen} />
          <Stack.Screen name="LoanScreen" component={LoanScreen} />

          {/* Naye Routes */}
          <Stack.Screen name="Suppliers" component={SuppliersScreen} />
          <Stack.Screen name="SupplierDetails" component={SupplierDetailsScreen} />
          <Stack.Screen name="Demands" component={DemandsScreen} />
          <Stack.Screen name="EmployeeLoan" component={EmployeeLoanScreen} />

          {/* Naye Forms */}
          <Stack.Screen name="AddSupplier" component={AddSupplierScreen} />
          <Stack.Screen name="AddDemand" component={AddDemandScreen} />
          <Stack.Screen name="AddSupplierPayment" component={AddSupplierPaymentScreen} />
          <Stack.Screen name="AddSupplierPaymentEntry" component={AddSupplierPaymentEntryScreen} />

          {/* Project Routes */}
          <Stack.Screen name="Projects" component={ProjectsScreen} />
          <Stack.Screen name="AddProject" component={AddProjectScreen} />
          <Stack.Screen name="ProjectDetails" component={ProjectDetailsScreen} />
          <Stack.Screen name="AddHead" component={AddHeadScreen} />

          {/* Project Bills Routes */}
          <Stack.Screen name="HeadDetails" component={HeadDetailsScreen} />
          <Stack.Screen name="AddBill" component={AddBillScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}