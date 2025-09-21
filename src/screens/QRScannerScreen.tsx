import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { AuthenticatorScreenNavigationProp } from '../types';
import { StorageService } from '../utils/storage';
import { theme } from '../utils/theme';

interface Props {
  navigation: AuthenticatorScreenNavigationProp;
}

export const QRScannerScreen: React.FC<Props> = ({ navigation }) => {
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [scanned, setScanned] = useState(false);

  useEffect(() => {
    // For development in Expo Go, we'll show a helpful message
    setHasPermission(false);
  }, []);

  const parseOtpAuthUrl = (url: string) => {
    try {
      const otpAuthRegex = /^otpauth:\/\/totp\/([^?]+)\?(.+)$/;
      const match = url.match(otpAuthRegex);
      
      if (!match) {
        throw new Error('Invalid OTP Auth URL format');
      }

      const [, label, params] = match;
      const urlParams = new URLSearchParams(params);
      
      const secret = urlParams.get('secret');
      const issuer = urlParams.get('issuer');
      
      if (!secret) {
        throw new Error('Secret key not found in QR code');
      }

      // Extract service name from label (format: "issuer:account" or just "account")
      let serviceName = decodeURIComponent(label);
      if (issuer) {
        serviceName = issuer;
      } else if (serviceName.includes(':')) {
        serviceName = serviceName.split(':')[0];
      }

      return {
        serviceName: serviceName || 'Unknown Service',
        secret: secret.replace(/\s/g, '').toUpperCase(),
      };
    } catch (error) {
      console.error('Error parsing OTP Auth URL:', error);
      throw error;
    }
  };

  const handleBarCodeScanned = async ({ type, data }: { type: string; data: string }) => {
    setScanned(true);
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

    try {
      // Check if it's an otpauth:// URL
      if (!data.startsWith('otpauth://totp/')) {
        Alert.alert(
          'Invalid QR Code',
          'This QR code does not contain a valid 2FA setup URL. Please scan a QR code from your service provider.',
          [{ text: 'OK', onPress: () => setScanned(false) }]
        );
        return;
      }

      const { serviceName, secret } = parseOtpAuthUrl(data);

      Alert.alert(
        'Account Found!',
        `Service: ${serviceName}\n\nWould you like to add this account?`,
        [
          {
            text: 'Cancel',
            style: 'cancel',
            onPress: () => setScanned(false),
          },
          {
            text: 'Add Account',
            onPress: async () => {
              try {
                const newAccount = {
                  id: Date.now().toString(),
                  serviceName,
                  secretKey: secret,
                  createdAt: Date.now(),
                };

                await StorageService.addAccount(newAccount);
                await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                
                Alert.alert(
                  'Success!',
                  `${serviceName} has been added to your authenticator.`,
                  [
                    {
                      text: 'OK',
                      onPress: () => navigation.navigate('AuthenticatorMain'),
                    },
                  ]
                );
              } catch (error) {
                console.error('Error saving account:', error);
                Alert.alert(
                  'Error',
                  'Failed to save the account. Please try again.',
                  [{ text: 'OK', onPress: () => setScanned(false) }]
                );
              }
            },
          },
        ]
      );
    } catch (error) {
      console.error('QR scan error:', error);
      Alert.alert(
        'Scan Error',
        'Could not read the QR code. Please make sure it\'s a valid 2FA QR code.',
        [{ text: 'OK', onPress: () => setScanned(false) }]
      );
    }
  };

  if (hasPermission === null) {
    return (
      <View style={[styles.container, styles.centered]}>
        <Text style={styles.permissionText}>Requesting camera permission...</Text>
      </View>
    );
  }

  if (hasPermission === false) {
    return (
      <View style={[styles.container, styles.centered]}>
        <Ionicons name="qr-code-outline" size={80} color={theme.colors.primary} />
        <Text style={styles.developmentTitle}>QR Scanner</Text>
        <Text style={styles.developmentText}>
          QR Code scanning requires camera permissions and native modules.
        </Text>
        <Text style={styles.developmentSubtext}>
          In Expo Go, this feature has limitations. For full functionality, build a development build or use manual entry.
        </Text>
        
        <View style={styles.instructionCard}>
          <Text style={styles.instructionTitle}>Manual Setup Instructions:</Text>
          <Text style={styles.instructionStep}>1. Go to your service's 2FA setup page</Text>
          <Text style={styles.instructionStep}>2. Look for "Can't scan QR code?" or "Manual entry"</Text>
          <Text style={styles.instructionStep}>3. Copy the secret key provided</Text>
          <Text style={styles.instructionStep}>4. Use "Add Account" to enter it manually</Text>
        </View>
        
        <TouchableOpacity
          style={styles.manualButton}
          onPress={() => navigation.navigate('AddAccount')}
        >
          <Ionicons name="add-circle" size={24} color={theme.colors.text} />
          <Text style={styles.manualButtonText}>Add Account Manually</Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backButtonText}>Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.headerButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={24} color={theme.colors.text} />
        </TouchableOpacity>
        
        <Text style={styles.title}>QR Scanner</Text>
        
        <View style={styles.headerButton} />
      </View>

      <View style={[styles.container, styles.centered]}>
        <Ionicons name="qr-code-outline" size={80} color={theme.colors.primary} />
        <Text style={styles.developmentTitle}>QR Scanner Unavailable</Text>
        <Text style={styles.developmentText}>
          QR Code scanning requires camera permissions and native modules that aren't available in Expo Go.
        </Text>
        <Text style={styles.developmentSubtext}>
          For full QR scanning functionality, you'll need to build a development build. For now, please use manual account entry.
        </Text>
        
        <View style={styles.instructionCard}>
          <Text style={styles.instructionTitle}>How to add accounts manually:</Text>
          <Text style={styles.instructionStep}>1. Go to your service's 2FA setup page</Text>
          <Text style={styles.instructionStep}>2. Look for "Can't scan QR code?" or "Enter manually"</Text>
          <Text style={styles.instructionStep}>3. Copy the secret key (long string of letters/numbers)</Text>
          <Text style={styles.instructionStep}>4. Use "Add Account" button to enter it</Text>
        </View>
        
        <TouchableOpacity
          style={styles.manualButton}
          onPress={() => navigation.navigate('AddAccount')}
        >
          <Ionicons name="add-circle" size={24} color={theme.colors.text} />
          <Text style={styles.manualButtonText}>Add Account Manually</Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backButtonText}>Go Back</Text>
        </TouchableOpacity>
      </View>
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
    padding: theme.spacing.xl,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: theme.spacing.lg,
    paddingTop: Platform.OS === 'ios' ? theme.spacing.xxl : theme.spacing.lg,
    backgroundColor: theme.colors.background,
    zIndex: 1,
  },
  headerButton: {
    padding: theme.spacing.sm,
    width: 40,
    alignItems: 'center',
  },
  title: {
    fontSize: theme.typography.sizes.xl,
    fontWeight: theme.typography.weights.bold,
    color: theme.colors.text,
  },
  scanner: {
    flex: 1,
  },
  overlay: {
    position: 'absolute',
    top: 120,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scanArea: {
    width: 250,
    height: 250,
    borderWidth: 2,
    borderColor: theme.colors.primary,
    borderRadius: theme.borderRadius.lg,
    backgroundColor: 'transparent',
  },
  instructions: {
    position: 'absolute',
    bottom: theme.spacing.xxl,
    left: theme.spacing.lg,
    right: theme.spacing.lg,
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.lg,
    borderRadius: theme.borderRadius.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  instructionTitle: {
    fontSize: theme.typography.sizes.lg,
    fontWeight: theme.typography.weights.semibold,
    color: theme.colors.text,
    marginBottom: theme.spacing.sm,
    textAlign: 'center',
  },
  instructionText: {
    fontSize: theme.typography.sizes.md,
    color: theme.colors.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
  },
  rescanContainer: {
    position: 'absolute',
    bottom: theme.spacing.lg,
    left: theme.spacing.lg,
    right: theme.spacing.lg,
  },
  rescanButton: {
    backgroundColor: theme.colors.primary,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.lg,
    alignItems: 'center',
  },
  rescanButtonText: {
    fontSize: theme.typography.sizes.lg,
    fontWeight: theme.typography.weights.semibold,
    color: theme.colors.text,
  },
  permissionTitle: {
    fontSize: theme.typography.sizes.xl,
    fontWeight: theme.typography.weights.bold,
    color: theme.colors.text,
    marginTop: theme.spacing.lg,
    marginBottom: theme.spacing.md,
    textAlign: 'center',
  },
  permissionText: {
    fontSize: theme.typography.sizes.md,
    color: theme.colors.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: theme.spacing.xl,
  },
  backButton: {
    backgroundColor: theme.colors.primary,
    paddingHorizontal: theme.spacing.xl,
    paddingVertical: theme.spacing.md,
    borderRadius: theme.borderRadius.lg,
  },
  backButtonText: {
    fontSize: theme.typography.sizes.lg,
    fontWeight: theme.typography.weights.semibold,
    color: theme.colors.text,
  },
  developmentTitle: {
    fontSize: theme.typography.sizes.xl,
    fontWeight: theme.typography.weights.bold,
    color: theme.colors.text,
    marginTop: theme.spacing.lg,
    marginBottom: theme.spacing.md,
    textAlign: 'center',
  },
  developmentText: {
    fontSize: theme.typography.sizes.md,
    color: theme.colors.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: theme.spacing.md,
    paddingHorizontal: theme.spacing.lg,
  },
  developmentSubtext: {
    fontSize: theme.typography.sizes.sm,
    color: theme.colors.textMuted,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: theme.spacing.xl,
    paddingHorizontal: theme.spacing.lg,
    fontStyle: 'italic',
  },
  instructionCard: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.lg,
    marginHorizontal: theme.spacing.lg,
    marginBottom: theme.spacing.xl,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  instructionStep: {
    fontSize: theme.typography.sizes.md,
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.sm,
    lineHeight: 20,
  },
  manualButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.primary,
    paddingHorizontal: theme.spacing.xl,
    paddingVertical: theme.spacing.md,
    borderRadius: theme.borderRadius.lg,
    marginBottom: theme.spacing.lg,
    ...theme.shadows.medium,
  },
  manualButtonText: {
    fontSize: theme.typography.sizes.lg,
    fontWeight: theme.typography.weights.semibold,
    color: theme.colors.text,
    marginLeft: theme.spacing.sm,
  },
});