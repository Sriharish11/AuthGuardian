import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import * as Linking from 'expo-linking';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../utils/theme';

export const SettingsScreen: React.FC = () => {
  const handleOpenLink = (url: string) => {
    Linking.openURL(url);
  };

  const handleAboutApp = () => {
    Alert.alert(
      'About AuthGuardian',
      'AuthGuardian is a secure, offline 2FA authenticator app that helps protect your digital accounts with time-based one-time passwords (TOTP).\n\nVersion: 1.0.0\nBuild: Demo Version',
      [{ text: 'OK' }]
    );
  };

  const handlePrivacyInfo = () => {
    Alert.alert(
      'Privacy & Security',
      '🔒 Your Data is Safe:\n\n• All secret keys are encrypted and stored locally on your device\n• No data is transmitted to external servers\n• The app works completely offline\n• We never collect or store your personal information\n• Secret keys never leave your device',
      [{ text: 'OK' }]
    );
  };

  const handleSecurityTips = () => {
    Alert.alert(
      'Security Best Practices',
      '🛡️ Stay Secure:\n\n• Use unique, strong passwords for all accounts\n• Enable 2FA on all supported services\n• Keep your device updated with latest security patches\n• Never share your secret keys or backup codes\n• Store backup codes in a secure location\n• Use a password manager',
      [{ text: 'Got it!' }]
    );
  };

  const SettingItem = ({ 
    icon, 
    title, 
    subtitle, 
    onPress, 
    showChevron = true,
    iconColor = theme.colors.primary 
  }: {
    icon: string;
    title: string;
    subtitle?: string;
    onPress: () => void;
    showChevron?: boolean;
    iconColor?: string;
  }) => (
    <TouchableOpacity style={styles.settingItem} onPress={onPress} activeOpacity={0.7}>
      <View style={styles.settingContent}>
        <Ionicons name={icon as any} size={24} color={iconColor} style={styles.settingIcon} />
        <View style={styles.settingText}>
          <Text style={styles.settingTitle}>{title}</Text>
          {subtitle && <Text style={styles.settingSubtitle}>{subtitle}</Text>}
        </View>
      </View>
      {showChevron && (
        <Ionicons name="chevron-forward" size={20} color={theme.colors.textMuted} />
      )}
    </TouchableOpacity>
  );

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.title}>Settings</Text>
        <Text style={styles.subtitle}>App information & security</Text>
      </View>

      {/* App Info Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>App Information</Text>
        
        <SettingItem
          icon="information-circle"
          title="About AuthGuardian"
          subtitle="Version info and app details"
          onPress={handleAboutApp}
        />
        
        <SettingItem
          icon="shield-checkmark"
          title="Privacy & Security"
          subtitle="How we protect your data"
          onPress={handlePrivacyInfo}
          iconColor={theme.colors.success}
        />
      </View>

      {/* Education Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Learn More</Text>
        
        <SettingItem
          icon="school"
          title="What is 2FA?"
          subtitle="Learn about Two-Factor Authentication"
          onPress={() => handleOpenLink('https://en.wikipedia.org/wiki/Multi-factor_authentication')}
          iconColor={theme.colors.secondary}
        />
        
        <SettingItem
          icon="bulb"
          title="Security Best Practices"
          subtitle="Tips to stay secure online"
          onPress={handleSecurityTips}
          iconColor={theme.colors.warning}
        />
        
        <SettingItem
          icon="help-circle"
          title="How to Set Up 2FA"
          subtitle="Step-by-step guide for popular services"
          onPress={() => handleOpenLink('https://www.google.com/search?q=how+to+enable+two+factor+authentication')}
          iconColor={theme.colors.tertiary}
        />
      </View>

      {/* Resources Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Resources</Text>
        
        <SettingItem
          icon="link"
          title="Google 2FA Setup"
          subtitle="Enable 2FA for your Google account"
          onPress={() => handleOpenLink('https://myaccount.google.com/signinoptions/two-step-verification')}
        />
        
        <SettingItem
          icon="link"
          title="Facebook 2FA Setup"
          subtitle="Secure your Facebook account"
          onPress={() => handleOpenLink('https://www.facebook.com/security/2fac/setup/')}
        />
        
        <SettingItem
          icon="link"
          title="GitHub 2FA Setup"
          subtitle="Protect your code repositories"
          onPress={() => handleOpenLink('https://docs.github.com/en/authentication/securing-your-account-with-two-factor-authentication-2fa')}
        />
      </View>

      {/* Security Notice */}
      <View style={styles.securityNotice}>
        <Ionicons name="warning" size={24} color={theme.colors.warning} />
        <View style={styles.noticeContent}>
          <Text style={styles.noticeTitle}>Important Security Notice</Text>
          <Text style={styles.noticeText}>
            Always keep backup codes for your accounts in a safe place. If you lose access to this app, 
            backup codes are the only way to regain access to your accounts.
          </Text>
        </View>
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>
          AuthGuardian - Securing your digital life
        </Text>
        <Text style={styles.footerSubtext}>
          Made with ❤️ for your security
        </Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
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
  section: {
    marginBottom: theme.spacing.lg,
  },
  sectionTitle: {
    fontSize: theme.typography.sizes.lg,
    fontWeight: theme.typography.weights.semibold,
    color: theme.colors.text,
    marginHorizontal: theme.spacing.lg,
    marginBottom: theme.spacing.md,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: theme.colors.surface,
    marginHorizontal: theme.spacing.lg,
    marginBottom: theme.spacing.xs,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  settingContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingIcon: {
    marginRight: theme.spacing.md,
  },
  settingText: {
    flex: 1,
  },
  settingTitle: {
    fontSize: theme.typography.sizes.md,
    fontWeight: theme.typography.weights.medium,
    color: theme.colors.text,
    marginBottom: theme.spacing.xs,
  },
  settingSubtitle: {
    fontSize: theme.typography.sizes.sm,
    color: theme.colors.textSecondary,
  },
  securityNotice: {
    flexDirection: 'row',
    backgroundColor: theme.colors.surface,
    margin: theme.spacing.lg,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    borderLeftWidth: 4,
    borderLeftColor: theme.colors.warning,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  noticeContent: {
    flex: 1,
    marginLeft: theme.spacing.md,
  },
  noticeTitle: {
    fontSize: theme.typography.sizes.md,
    fontWeight: theme.typography.weights.semibold,
    color: theme.colors.text,
    marginBottom: theme.spacing.xs,
  },
  noticeText: {
    fontSize: theme.typography.sizes.sm,
    color: theme.colors.textSecondary,
    lineHeight: 18,
  },
  footer: {
    alignItems: 'center',
    padding: theme.spacing.xl,
    paddingBottom: theme.spacing.xxl,
  },
  footerText: {
    fontSize: theme.typography.sizes.md,
    fontWeight: theme.typography.weights.medium,
    color: theme.colors.text,
    marginBottom: theme.spacing.xs,
  },
  footerSubtext: {
    fontSize: theme.typography.sizes.sm,
    color: theme.colors.textMuted,
    fontStyle: 'italic',
  },
});