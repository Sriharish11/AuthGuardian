import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../utils/theme';

interface Props {
  onAddAccount: () => void;
  onScanQR: () => void;
}

export const EmptyState: React.FC<Props> = ({ onAddAccount, onScanQR }) => {
  return (
    <View style={styles.container}>
      <View style={styles.iconContainer}>
        <Ionicons name="shield-checkmark" size={80} color={theme.colors.primary} />
      </View>
      
      <Text style={styles.title}>Welcome to AuthGuardian</Text>
      <Text style={styles.subtitle}>
        Your journey to digital security starts here
      </Text>
      
      <View style={styles.infoContainer}>
        <View style={styles.infoItem}>
          <Ionicons name="lock-closed" size={24} color={theme.colors.secondary} />
          <Text style={styles.infoText}>
            Two-Factor Authentication (2FA) adds an extra layer of security to your accounts
          </Text>
        </View>
        
        <View style={styles.infoItem}>
          <Ionicons name="time" size={24} color={theme.colors.secondary} />
          <Text style={styles.infoText}>
            Generated codes change every 30 seconds, making them extremely secure
          </Text>
        </View>
        
        <View style={styles.infoItem}>
          <Ionicons name="phone-portrait" size={24} color={theme.colors.secondary} />
          <Text style={styles.infoText}>
            Works completely offline - your security keys never leave your device
          </Text>
        </View>
      </View>
      
      <TouchableOpacity
        style={styles.addButton}
        onPress={onAddAccount}
        activeOpacity={0.8}
      >
        <Ionicons name="add-circle" size={24} color={theme.colors.text} />
        <Text style={styles.addButtonText}>Add Your First Account</Text>
      </TouchableOpacity>
      
      <TouchableOpacity
        style={styles.qrButton}
        onPress={onScanQR}
        activeOpacity={0.8}
      >
        <Ionicons name="qr-code-outline" size={24} color={theme.colors.text} />
        <Text style={styles.qrButtonText}>Scan QR Code</Text>
      </TouchableOpacity>
      
      <Text style={styles.helpText}>
        Look for "2FA", "Two-Factor Authentication", or "App Authenticator" in your account settings
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: theme.spacing.xl,
  },
  iconContainer: {
    marginBottom: theme.spacing.xl,
  },
  title: {
    fontSize: theme.typography.sizes.xxxl,
    fontWeight: theme.typography.weights.bold,
    color: theme.colors.text,
    textAlign: 'center',
    marginBottom: theme.spacing.md,
  },
  subtitle: {
    fontSize: theme.typography.sizes.lg,
    color: theme.colors.textSecondary,
    textAlign: 'center',
    marginBottom: theme.spacing.xxl,
  },
  infoContainer: {
    width: '100%',
    marginBottom: theme.spacing.xxl,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: theme.spacing.lg,
    paddingHorizontal: theme.spacing.md,
  },
  infoText: {
    flex: 1,
    fontSize: theme.typography.sizes.md,
    color: theme.colors.textSecondary,
    marginLeft: theme.spacing.md,
    lineHeight: 22,
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.primary,
    paddingHorizontal: theme.spacing.xl,
    paddingVertical: theme.spacing.md,
    borderRadius: theme.borderRadius.xl,
    marginBottom: theme.spacing.lg,
    ...theme.shadows.medium,
  },
  addButtonText: {
    fontSize: theme.typography.sizes.lg,
    fontWeight: theme.typography.weights.semibold,
    color: theme.colors.text,
    marginLeft: theme.spacing.sm,
  },
  qrButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    borderWidth: 2,
    borderColor: theme.colors.primary,
    paddingHorizontal: theme.spacing.xl,
    paddingVertical: theme.spacing.md,
    borderRadius: theme.borderRadius.xl,
    marginBottom: theme.spacing.lg,
    ...theme.shadows.small,
  },
  qrButtonText: {
    fontSize: theme.typography.sizes.lg,
    fontWeight: theme.typography.weights.semibold,
    color: theme.colors.text,
    marginLeft: theme.spacing.sm,
  },
  helpText: {
    fontSize: theme.typography.sizes.sm,
    color: theme.colors.textMuted,
    textAlign: 'center',
    fontStyle: 'italic',
  },
});