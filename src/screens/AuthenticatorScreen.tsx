import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import * as Haptics from 'expo-haptics';
import { Ionicons } from '@expo/vector-icons';
import { Account, AuthenticatorScreenNavigationProp } from '../types';
import { StorageService } from '../utils/storage';
import { TOTPGenerator } from '../utils/totp';
import { theme } from '../utils/theme';
import { EmptyState } from '../components/EmptyState';
import { AccountCard } from '../components/AccountCard';

interface Props {
  navigation: AuthenticatorScreenNavigationProp;
}

export const AuthenticatorScreen: React.FC<Props> = ({ navigation }) => {
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [totpCodes, setTotpCodes] = useState<{ [key: string]: string }>({});
  const [timeRemaining, setTimeRemaining] = useState(30);
  const [loading, setLoading] = useState(true);

  const loadAccounts = async () => {
    try {
      const loadedAccounts = await StorageService.getAccounts();
      setAccounts(loadedAccounts);
      
      // Generate initial TOTP codes
      const codes: { [key: string]: string } = {};
      loadedAccounts.forEach(account => {
        codes[account.id] = TOTPGenerator.generateTOTP(account.secretKey);
      });
      setTotpCodes(codes);
    } catch (error) {
      console.error('Error loading accounts:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateTotpCodes = useCallback(() => {
    const codes: { [key: string]: string } = {};
    accounts.forEach(account => {
      codes[account.id] = TOTPGenerator.generateTOTP(account.secretKey);
    });
    setTotpCodes(codes);
  }, [accounts]);

  useFocusEffect(
    useCallback(() => {
      loadAccounts();
    }, [])
  );

  useEffect(() => {
    const interval = setInterval(() => {
      const remaining = TOTPGenerator.getTimeRemaining();
      setTimeRemaining(remaining);
      
      // Regenerate codes when timer resets
      if (remaining === 30) {
        updateTotpCodes();
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [updateTotpCodes]);

  const handleCopyCode = async (code: string) => {
    // Clipboard functionality temporarily disabled for Android compatibility
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    Alert.alert('Code Ready!', `Your TOTP code is: ${code}`);
  };

  const handleDeleteAccount = (accountId: string) => {
    Alert.alert(
      'Delete Account',
      'Are you sure you want to delete this account? This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
            await StorageService.removeAccount(accountId);
            await loadAccounts();
          },
        },
      ]
    );
  };

  const renderAccount = ({ item }: { item: Account }) => (
    <AccountCard
      account={item}
      totpCode={totpCodes[item.id] || '------'}
      timeRemaining={timeRemaining}
      onCopy={() => handleCopyCode(totpCodes[item.id])}
      onDelete={() => handleDeleteAccount(item.id)}
    />
  );

  if (loading) {
    return (
      <View style={[styles.container, styles.centered]}>
        <Text style={styles.loadingText}>Loading...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {accounts.length === 0 ? (
        <EmptyState 
          onAddAccount={() => navigation.navigate('AddAccount')} 
          onScanQR={() => navigation.navigate('QRScanner')}
        />
      ) : (
        <>
          <View style={styles.header}>
            <Text style={styles.title}>Your Accounts</Text>
            <Text style={styles.subtitle}>
              {accounts.length} account{accounts.length !== 1 ? 's' : ''} secured
            </Text>
          </View>
          
          <FlatList
            data={accounts}
            renderItem={renderAccount}
            keyExtractor={(item) => item.id}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.listContent}
          />
        </>
      )}
      
      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate('AddAccount')}
        activeOpacity={0.8}
      >
        <Ionicons name="add" size={28} color={theme.colors.text} />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  centered: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    padding: theme.spacing.lg,
    paddingBottom: theme.spacing.md,
  },
  title: {
    fontSize: theme.typography.sizes.xxl,
    fontWeight: theme.typography.weights.bold,
    color: theme.colors.text,
    marginBottom: theme.spacing.xs,
  },
  subtitle: {
    fontSize: theme.typography.sizes.md,
    color: theme.colors.textSecondary,
  },
  listContent: {
    padding: theme.spacing.lg,
    paddingTop: 0,
  },
  loadingText: {
    fontSize: theme.typography.sizes.lg,
    color: theme.colors.textSecondary,
  },
  fab: {
    position: 'absolute',
    bottom: theme.spacing.xl,
    right: theme.spacing.xl,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: theme.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    ...theme.shadows.large,
  },
});