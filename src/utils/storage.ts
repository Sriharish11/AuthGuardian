import * as SecureStore from 'expo-secure-store';
import { Account, SecurityService } from '../types';

const ACCOUNTS_KEY = 'auth_guardian_accounts';
const SECURITY_SERVICES_KEY = 'auth_guardian_security_services';

export class StorageService {
  static async getAccounts(): Promise<Account[]> {
    try {
      const accountsJson = await SecureStore.getItemAsync(ACCOUNTS_KEY);
      return accountsJson ? JSON.parse(accountsJson) : [];
    } catch (error) {
      console.error('Error getting accounts:', error);
      return [];
    }
  }

  static async saveAccounts(accounts: Account[]): Promise<void> {
    try {
      await SecureStore.setItemAsync(ACCOUNTS_KEY, JSON.stringify(accounts));
    } catch (error) {
      console.error('Error saving accounts:', error);
      throw error;
    }
  }

  static async addAccount(account: Account): Promise<void> {
    const accounts = await this.getAccounts();
    accounts.push(account);
    await this.saveAccounts(accounts);
  }

  static async removeAccount(accountId: string): Promise<void> {
    const accounts = await this.getAccounts();
    const filteredAccounts = accounts.filter(account => account.id !== accountId);
    await this.saveAccounts(filteredAccounts);
  }

  static async getSecurityServices(): Promise<SecurityService[]> {
    try {
      const servicesJson = await SecureStore.getItemAsync(SECURITY_SERVICES_KEY);
      if (servicesJson) {
        return JSON.parse(servicesJson);
      } else {
        // Initialize with default services
        const defaultServices = this.getDefaultSecurityServices();
        await this.saveSecurityServices(defaultServices);
        return defaultServices;
      }
    } catch (error) {
      console.error('Error getting security services:', error);
      return this.getDefaultSecurityServices();
    }
  }

  static async saveSecurityServices(services: SecurityService[]): Promise<void> {
    try {
      await SecureStore.setItemAsync(SECURITY_SERVICES_KEY, JSON.stringify(services));
    } catch (error) {
      console.error('Error saving security services:', error);
      throw error;
    }
  }

  static async completeSecurityService(serviceId: string): Promise<void> {
    const services = await this.getSecurityServices();
    const updatedServices = services.map(service => 
      service.id === serviceId ? { ...service, isCompleted: true } : service
    );
    await this.saveSecurityServices(updatedServices);
  }

  private static getDefaultSecurityServices(): SecurityService[] {
    return [
      {
        id: 'google',
        name: 'Google Account',
        description: 'Secure your Google services with 2FA',
        points: 100,
        icon: '🔍',
        isCompleted: false,
      },
      {
        id: 'facebook',
        name: 'Facebook',
        description: 'Protect your social media account',
        points: 80,
        icon: '👥',
        isCompleted: false,
      },
      {
        id: 'twitter',
        name: 'Twitter/X',
        description: 'Secure your social media presence',
        points: 80,
        icon: '🐦',
        isCompleted: false,
      },
      {
        id: 'microsoft',
        name: 'Microsoft Account',
        description: 'Protect your Microsoft services',
        points: 90,
        icon: '🪟',
        isCompleted: false,
      },
      {
        id: 'apple',
        name: 'Apple ID',
        description: 'Secure your Apple ecosystem',
        points: 90,
        icon: '🍎',
        isCompleted: false,
      },
      {
        id: 'github',
        name: 'GitHub',
        description: 'Protect your code repositories',
        points: 85,
        icon: '⚡',
        isCompleted: false,
      },
      {
        id: 'discord',
        name: 'Discord',
        description: 'Secure your gaming communications',
        points: 70,
        icon: '🎮',
        isCompleted: false,
      },
      {
        id: 'amazon',
        name: 'Amazon',
        description: 'Protect your shopping and AWS',
        points: 85,
        icon: '📦',
        isCompleted: false,
      },
      {
        id: 'dropbox',
        name: 'Dropbox',
        description: 'Secure your cloud storage',
        points: 75,
        icon: '☁️',
        isCompleted: false,
      },
      {
        id: 'linkedin',
        name: 'LinkedIn',
        description: 'Protect your professional network',
        points: 75,
        icon: '💼',
        isCompleted: false,
      },
    ];
  }
}