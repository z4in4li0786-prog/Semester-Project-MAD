
import React, { useRef, useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import api from '../services/api';

export default function Login({ navigation }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const passwordInputRef = useRef(null);

  const validate = () => {
    const newErrors = {};

    if (!username.trim()) newErrors.username = 'Username zaroori hai';
    if (!password.trim()) newErrors.password = 'Password zaroori hai';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = async () => {
    if (!validate()) return;

    setLoading(true);

    try {
      const response = await api.post('/auth/login', {
        username: username.trim(),
        password,
      });

      const { token, role, username: loggedInUsername } = response.data;

      if (!token || !['admin', 'employee'].includes(role)) {
        throw new Error('Invalid login response');
      }

      await AsyncStorage.multiSet([
        ['token', token],
        ['role', role],
        ['username', loggedInUsername || username.trim()],
      ]);

      navigation.replace(
        role === 'admin' ? 'AdminDashboard' : 'EmployeeDashboard'
      );
    } catch (error) {
      await AsyncStorage.multiRemove(['token', 'role', 'username']).catch(() => {});

      const message = error.response?.data?.message ||
        (error.message === 'Invalid login response'
          ? 'Server se galat login response mila'
          : 'Server se connect nahi ho saka!');

      Alert.alert('Login Failed', message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboard}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.loginCard}>

            <View style={styles.iconContainer}>
              <Text style={styles.userIcon}>♙</Text>
            </View>

            <Text style={styles.title}>Sign in to Staff Manager</Text>

            <View style={styles.formContainer}>
              <Text style={styles.label}>Username</Text>

              <TextInput
                style={[
                  styles.input,
                  errors.username && styles.inputError,
                ]}
                placeholder="Enter username"
                placeholderTextColor="#8C959F"
                value={username}
                onChangeText={(t) => {
                  setUsername(t);
                  setErrors((current) => ({
                    ...current,
                    username: '',
                  }));
                }}
                autoCapitalize="none"
                autoCorrect={false}
                textContentType="username"
                returnKeyType="next"
                onSubmitEditing={() => passwordInputRef.current?.focus()}
              />

              {errors.username ? (
                <Text style={styles.errorText}>{errors.username}</Text>
              ) : null}

              <Text style={styles.label}>Password</Text>

              <TextInput
                ref={passwordInputRef}
                style={[
                  styles.input,
                  errors.password && styles.inputError,
                ]}
                placeholder="Enter password"
                placeholderTextColor="#8C959F"
                value={password}
                onChangeText={(t) => {
                  setPassword(t);
                  setErrors((current) => ({
                    ...current,
                    password: '',
                  }));
                }}
                secureTextEntry
                autoCapitalize="none"
                autoCorrect={false}
                textContentType="password"
                returnKeyType="go"
                onSubmitEditing={handleLogin}
              />

              {errors.password ? (
                <Text style={styles.errorText}>{errors.password}</Text>
              ) : null}

              <TouchableOpacity
                style={styles.forgotBtn}
                onPress={() =>
                  Alert.alert(
                    'Forgot password',
                    'Please contact your administrator to reset your password.'
                  )
                }
              >
                <Text style={styles.forgotText}>Forgot password?</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.loginBtn,
                  loading && styles.disabledBtn,
                ]}
                onPress={handleLogin}
                disabled={loading}
                activeOpacity={0.8}
              >
                {loading ? (
                  <ActivityIndicator color="#FFFFFF" />
                ) : (
                  <Text style={styles.loginBtnText}>Sign in</Text>
                )}
              </TouchableOpacity>
            </View>

            <Text style={styles.footerText}>
              Admins and employees use the same login
            </Text>

          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  keyboard: {
    flex: 1,
  },

  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  loginCard: {
    width: '100%',
    maxWidth: 420,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D1D9E0',
    borderRadius: 8,
    padding: 16,
  },

  iconContainer: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#24292F',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginTop: 36,
    marginBottom: 14,
  },

  userIcon: {
    color: '#FFFFFF',
    fontSize: 21,
    fontWeight: '600',
  },

  title: {
    fontSize: 16,
    fontWeight: '400',
    color: '#24292F',
    textAlign: 'center',
    marginBottom: 20,
  },

  formContainer: {
    backgroundColor: '#F6F8FA',
    borderWidth: 1,
    borderColor: '#D1D9E0',
    borderRadius: 6,
    padding: 10,
  },

  label: {
    fontSize: 12,
    fontWeight: '600',
    color: '#24292F',
    marginBottom: 5,
    marginTop: 2,
  },

  input: {
    height: 40,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D1D9E0',
    borderRadius: 6,
    paddingHorizontal: 10,
    fontSize: 13,
    color: '#24292F',
    marginBottom: 10,
  },

  inputError: {
    borderColor: '#CF222E',
    backgroundColor: '#FFEBE9',
  },

  errorText: {
    color: '#CF222E',
    fontSize: 11,
    marginTop: -6,
    marginBottom: 8,
  },

  forgotBtn: {
    alignSelf: 'flex-end',
    marginBottom: 12,
  },

  forgotText: {
    color: '#0969DA',
    fontSize: 12,
    fontWeight: '500',
  },

  loginBtn: {
    height: 40,
    backgroundColor: '#1F883D',
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 2,
  },

  disabledBtn: {
    opacity: 0.7,
  },

  loginBtnText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '600',
  },

  footerText: {
    fontSize: 11,
    color: '#57606A',
    textAlign: 'center',
    marginTop: 18,
    marginBottom: 4,
  },
});
