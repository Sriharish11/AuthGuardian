import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Account } from '../types';
import { TOTPGenerator } from '../utils/totp';
import { theme } from '../utils/theme';

interface Props {
  account: Account;
  totpCode: string;
  timeRemaining: number;
  onCopy: () => void;
  onDelete: () => void;
}

export const AccountCard: React.FC<Props> = ({
  account,
  totpCode,
  timeRemaining,
  onCopy,
  onDelete,
}) => {
  const progress = TOTPGenerator.getProgress();
  const progressPercentage = progress * 100;
  
  // Get service icon or use first letter
  const getServiceIcon = (serviceName: string) => {
    const icons: { [key: string]: string } = {
      google: '🔍',
      facebook: '👥',
      twitter: '🐦',
      microsoft: '🪟',
      apple: '🍎',
      github: '⚡',
      discord: '🎮',
      amazon: '📦',
      dropbox: '☁️',
      linkedin: '💼',
    };
    
    const key = serviceName.toLowerCase();
    return icons[key] || serviceName.charAt(0).toUpperCase();
  };

  const formatCode = (code: string) => {
    return code.replace(/(\d{3})(\d{3})/, '$1 $2');
  };

  const getTimeColor = () => {
    if (timeRemaining <= 5) return theme.colors.error;
    if (timeRemaining <= 10) return theme.colors.warning;
    return theme.colors.secondary;
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.card}
        onPress={onCopy}
        activeOpacity={0.7}
      >
        <View style={styles.header}>
          <View style={styles.serviceInfo}>
            <View style={styles.iconContainer}>
              <Text style={styles.serviceIcon}>
                {getServiceIcon(account.serviceName)}
              </Text>
            </View>
            <View style={styles.serviceDetails}>
              <Text style={styles.serviceName}>{account.serviceName}</Text>
              <Text style={styles.addedDate}>
                Added {new Date(account.createdAt).toLocaleDateString()}
              </Text>
            </View>
          </View>
          
          <TouchableOpacity
            style={styles.deleteButton}
            onPress={onDelete}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <Ionicons name="trash-outline" size={20} color={theme.colors.textMuted} />
          </TouchableOpacity>
        </View>
        
        <View style={styles.codeContainer}>
          <Text style={styles.code}>{formatCode(totpCode)}</Text>
          <View style={styles.copyIcon}>
            <Ionicons name="copy-outline" size={20} color={theme.colors.textSecondary} />
          </View>
        </View>
        
        <View style={styles.timerContainer}>
          <View style={styles.progressBarBackground}>
            <View
              style={[
                styles.progressBar,
                {
                  width: `${progressPercentage}%`,
                  backgroundColor: getTimeColor(),
                },
              ]}
            />
          </View>
          <Text style={[styles.timeText, { color: getTimeColor() }]}>
            {timeRemaining}s
          </Text>
        </View>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: theme.spacing.md,
  },
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
    ...theme.shadows.small,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.lg,
  },
  serviceInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: theme.colors.surfaceVariant,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: theme.spacing.md,
  },
  serviceIcon: {
    fontSize: 20,
  },
  serviceDetails: {
    flex: 1,
  },
  serviceName: {
    fontSize: theme.typography.sizes.lg,
    fontWeight: theme.typography.weights.semibold,
    color: theme.colors.text,
    marginBottom: theme.spacing.xs,
  },
  addedDate: {
    fontSize: theme.typography.sizes.sm,
    color: theme.colors.textMuted,
  },
  deleteButton: {
    padding: theme.spacing.sm,
  },
  codeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.lg,
  },
  code: {
    fontSize: theme.typography.sizes.xxxl,
    fontWeight: theme.typography.weights.bold,
    color: theme.colors.primary,
    fontFamily: 'monospace',
    letterSpacing: 2,
  },
  copyIcon: {
    opacity: 0.7,
  },
  timerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  progressBarBackground: {
    flex: 1,
    height: 4,
    backgroundColor: theme.colors.border,
    borderRadius: 2,
    marginRight: theme.spacing.md,
  },
  progressBar: {
    height: '100%',
    borderRadius: 2,
  },
  timeText: {
    fontSize: theme.typography.sizes.md,
    fontWeight: theme.typography.weights.medium,
    minWidth: 30,
    textAlign: 'right',
  },
});