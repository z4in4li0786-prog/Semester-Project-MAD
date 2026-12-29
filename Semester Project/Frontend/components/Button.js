import React from 'react';
import { ActivityIndicator, StyleSheet, Text, TouchableOpacity } from 'react-native';
import theme from '../theme';

export default function Button({
  title,
  onPress,
  loading = false,
  variant = 'primary',
  disabled = false,
  style,
}) {
  const variantStyle = styles[variant] || styles.primary;
  const textStyle = variant === 'secondary' ? styles.secondaryText : styles.whiteText;
  const shadowStyle = variant === 'primary' ? theme.shadows.primary : null;

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      disabled={disabled || loading}
      onPress={onPress}
      style={[styles.button, variantStyle, shadowStyle, (disabled || loading) && styles.disabled, style]}
    >
      {loading ? (
        <ActivityIndicator color={variant === 'secondary' ? theme.colors.primary : theme.colors.surface} />
      ) : (
        <Text style={[styles.text, textStyle]}>{title}</Text>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 52,
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: theme.radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primary: { backgroundColor: theme.colors.primary },
  secondary: {
    backgroundColor: theme.colors.primaryLight,
    borderWidth: 1,
    borderColor: theme.colors.primary,
  },
  danger: { backgroundColor: theme.colors.danger },
  text: theme.typography.button,
  whiteText: { color: theme.colors.surface },
  secondaryText: { color: theme.colors.primary },
  disabled: { opacity: 0.5 },
});
