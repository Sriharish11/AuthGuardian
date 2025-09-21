import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Alert,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import * as Haptics from 'expo-haptics';
import { Ionicons } from '@expo/vector-icons';
import { Account, AuthenticatorScreenNavigationProp } from '../types';
import { StorageService } from '../utils/storage';
import { theme } from '../utils/theme';

interface Props {
  navigation: AuthenticatorScreenNavigationProp;
}

export const AddAccountScreen: React.FC<Props> = ({ navigation }) => {
  const [serviceName, setServiceName] = useState('');
  const [secretKey, setSecretKey] = useState('');
  const [loading, setLoading] = useState(false);

  const validateInputs = (): boolean => {
    if (!serviceName.trim()) {
      Alert.alert('Error', 'Please enter a service name');
      return false;
    }

    if (!secretKey.trim()) {
      Alert.alert('Error', 'Please enter the secret key');
      return false;
    }

    // Basic validation for secret key format
    const cleanedKey = secretKey.replace(/\s/g, '').toUpperCase();
    if (cleanedKey.length < 16) {
      Alert.alert('Error', 'Secret key seems too short. Please check and try again.');
      return false;
    }

    return true;
  };

  const handleSave = async () => {
    if (!validateInputs()) return;

    setLoading(true);
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);

    try {
      const newAccount: Account = {
        id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
        serviceName: serviceName.trim(),
        secretKey: secretKey.replace(/\s/g, '').toUpperCase(),
        createdAt: Date.now(),
      };

      await StorageService.addAccount(newAccount);
      
      Alert.alert(
        'Success!',
        'Account added successfully',
        [
          {
            text: 'OK',
            onPress: () => navigation.goBack(),
          },
        ]
      );
    } catch (error) {
      Alert.alert('Error', 'Failed to save account. Please try again.');
      console.error('Error saving account:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="arrow-back" size={24} color={theme.colors.text} />
          </TouchableOpacity>
          <Text style={styles.title}>Add Account</Text>
          <View style={{ width: 24 }} />
        </View>

        <View style={styles.content}>
          <View style={styles.instructionsContainer}>
            <Ionicons name="information-circle" size={24} color={theme.colors.primary} />
            <Text style={styles.instructionsTitle}>How to find your secret key:</Text>
          </View>

          <View style={styles.stepContainer}>
            <Text style={styles.stepNumber}>1</Text>
            <Text style={styles.stepText}>
              Go to your account's security settings
            </Text>
          </View>

          <View style={styles.stepContainer}>
            <Text style={styles.stepNumber}>2</Text>
            <Text style={styles.stepText}>
              Look for "Two-Factor Authentication", "2FA", or "App Authenticator"
            </Text>
          </View>

          <View style={styles.stepContainer}>
            <Text style={styles.stepNumber}>3</Text>
            <Text style={styles.stepText}>
              Choose "Setup using app" or similar option
            </Text>
          </View>

          <View style={styles.stepContainer}>
            <Text style={styles.stepNumber}>4</Text>
            <Text style={styles.stepText}>
              Copy the secret key (usually a long string of letters and numbers)
            </Text>
          </View>

          <View style={styles.scanOption}>
            <View style={styles.divider}>
              <View style={styles.dividerLine} />
              <Text style={styles.dividerText}>OR</Text>
              <View style={styles.dividerLine} />
            </View>
            
            <TouchableOpacity
              style={styles.qrButton}
              onPress={() => navigation.navigate('QRScanner')}
              activeOpacity={0.8}
            >
              <Ionicons name="qr-code-outline" size={28} color={theme.colors.text} />
              <Text style={styles.qrButtonText}>Scan QR Code</Text>
              <Text style={styles.qrButtonSubtext}>Quick setup from your service</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.formContainer}>
            <View style={styles.inputContainer}>
              <Text style={styles.label}>Service Name</Text>
              <TextInput
                style={styles.input}
                placeholder="e.g. Google, Facebook, GitHub"
                placeholderTextColor={theme.colors.textMuted}
                value={serviceName}
                onChangeText={setServiceName}
                autoCapitalize="words"
                returnKeyType="next"
              />
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>Secret Key</Text>
              <TextInput
                style={[styles.input, styles.secretInput]}
                placeholder="Paste your secret key here"
                placeholderTextColor={theme.colors.textMuted}
                value={secretKey}
                onChangeText={setSecretKey}
                autoCapitalize="characters"
                autoCorrect={false}
                multiline
                returnKeyType="done"
                secureTextEntry={false}
              />
              <Text style={styles.helperText}>
                This key will be stored securely on your device only
              </Text>
            </View>
          </View>

          <TouchableOpacity
            style={[
              styles.saveButton,
              (!serviceName.trim() || !secretKey.trim() || loading) && styles.saveButtonDisabled,
            ]}
            onPress={handleSave}
            disabled={!serviceName.trim() || !secretKey.trim() || loading}
            activeOpacity={0.8}
          >
            <Ionicons 
              name="shield-checkmark" 
              size={24} 
              color={theme.colors.text} 
              style={styles.saveIcon}
            />
            <Text style={styles.saveButtonText}>
              {loading ? 'Saving...' : 'Add Account'}
            </Text>
          </TouchableOpacity>

          <View style={styles.securityNote}>
            <Ionicons name="lock-closed" size={20} color={theme.colors.secondary} />
            <Text style={styles.securityText}>
              Your secret keys are encrypted and stored locally. They never leave your device.
            </Text>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  scrollView: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: theme.spacing.lg,
    paddingTop: theme.spacing.xl,
  },
  backButton: {
    padding: theme.spacing.sm,
  },
  title: {
    fontSize: theme.typography.sizes.xxl,
    fontWeight: theme.typography.weights.bold,
    color: theme.colors.text,
  },
  content: {
    padding: theme.spacing.lg,
  },
  instructionsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.lg,
  },
  instructionsTitle: {
    fontSize: theme.typography.sizes.lg,
    fontWeight: theme.typography.weights.semibold,
    color: theme.colors.text,
    marginLeft: theme.spacing.sm,
  },
  stepContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: theme.spacing.md,
  },
  stepNumber: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: theme.colors.primary,
    color: theme.colors.text,
    fontSize: theme.typography.sizes.sm,
    fontWeight: theme.typography.weights.bold,
    textAlign: 'center',
    lineHeight: 24,
    marginRight: theme.spacing.md,
  },
  stepText: {
    flex: 1,
    fontSize: theme.typography.sizes.md,
    color: theme.colors.textSecondary,
    lineHeight: 20,
  },
  formContainer: {
    marginTop: theme.spacing.xxl,
  },
  inputContainer: {
    marginBottom: theme.spacing.lg,
  },
  label: {
    fontSize: theme.typography.sizes.md,
    fontWeight: theme.typography.weights.medium,
    color: theme.colors.text,
    marginBottom: theme.spacing.sm,
  },
  input: {
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.md,
    fontSize: theme.typography.sizes.md,
    color: theme.colors.text,
  },
  secretInput: {
    minHeight: 80,
    textAlignVertical: 'top',
    fontFamily: 'monospace',
  },
  helperText: {
    fontSize: theme.typography.sizes.sm,
    color: theme.colors.textMuted,
    marginTop: theme.spacing.xs,
    fontStyle: 'italic',
  },
  saveButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.colors.primary,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.lg,
    marginTop: theme.spacing.xl,
    ...theme.shadows.medium,
  },
  saveButtonDisabled: {
    backgroundColor: theme.colors.textMuted,
    opacity: 0.5,
  },
  saveIcon: {
    marginRight: theme.spacing.sm,
  },
  saveButtonText: {
    fontSize: theme.typography.sizes.lg,
    fontWeight: theme.typography.weights.semibold,
    color: theme.colors.text,
  },
  securityNote: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.md,
    marginTop: theme.spacing.lg,
    borderLeftWidth: 3,
    borderLeftColor: theme.colors.secondary,
  },
  securityText: {
    flex: 1,
    fontSize: theme.typography.sizes.sm,
    color: theme.colors.textSecondary,
    marginLeft: theme.spacing.sm,
    lineHeight: 18,
  },
  scanOption: {
    marginVertical: theme.spacing.xl,
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.lg,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: theme.colors.border,
  },
  dividerText: {
    fontSize: theme.typography.sizes.sm,
    color: theme.colors.textMuted,
    marginHorizontal: theme.spacing.md,
    fontWeight: theme.typography.weights.medium,
  },
  qrButton: {
    backgroundColor: theme.colors.surface,
    borderWidth: 2,
    borderColor: theme.colors.primary,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.lg,
    alignItems: 'center',
    ...theme.shadows.small,
  },
  qrButtonText: {
    fontSize: theme.typography.sizes.lg,
    fontWeight: theme.typography.weights.semibold,
    color: theme.colors.text,
    marginTop: theme.spacing.sm,
  },
  qrButtonSubtext: {
    fontSize: theme.typography.sizes.sm,
    color: theme.colors.textSecondary,
    marginTop: theme.spacing.xs,
    textAlign: 'center',
  },
});