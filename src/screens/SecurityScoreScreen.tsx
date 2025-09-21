import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import * as Haptics from 'expo-haptics';
import * as Linking from 'expo-linking';
import { Ionicons } from '@expo/vector-icons';
import { SecurityService, SecurityScore } from '../types';
import { StorageService } from '../utils/storage';
import { SecurityScoreCalculator } from '../utils/securityScore';
import { theme } from '../utils/theme';

export const SecurityScoreScreen: React.FC = () => {
  const [services, setServices] = useState<SecurityService[]>([]);
  const [score, setScore] = useState<SecurityScore>({
    totalPoints: 0,
    completedServices: 0,
    rank: 'Security Novice',
    level: 0,
  });
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    try {
      const loadedServices = await StorageService.getSecurityServices();
      setServices(loadedServices);
      
      const calculatedScore = SecurityScoreCalculator.calculateScore(loadedServices);
      setScore(calculatedScore);
    } catch (error) {
      console.error('Error loading security data:', error);
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [])
  );

  const handleCompleteService = async (serviceId: string) => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    
    Alert.alert(
      'Mark as Complete',
      'Have you enabled 2FA for this service?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Yes, Complete!',
          style: 'default',
          onPress: async () => {
            await StorageService.completeSecurityService(serviceId);
            await loadData();
            
            // Celebrate the achievement
            await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
            
            const service = services.find(s => s.id === serviceId);
            if (service) {
              Alert.alert(
                '🎉 Congratulations!',
                `You earned ${service.points} points for securing ${service.name}!`
              );
            }
          },
        },
      ]
    );
  };

  const handleServicePress = (service: SecurityService) => {
    if (service.isCompleted) {
      Alert.alert(
        '✅ Already Secured',
        `You've already enabled 2FA for ${service.name}. Great job!`
      );
    } else {
      Alert.alert(
        service.name,
        service.description + '\n\nWould you like to set up 2FA for this service?',
        [
          { text: 'Not Now', style: 'cancel' },
          {
            text: 'Learn How',
            onPress: () => {
              // In a real app, you could link to specific setup instructions
              Linking.openURL(`https://www.google.com/search?q=${service.name}+two+factor+authentication+setup`);
            },
          },
          {
            text: 'Mark Complete',
            onPress: () => handleCompleteService(service.id),
          },
        ]
      );
    }
  };

  const nextRankInfo = SecurityScoreCalculator.getNextRankInfo(score);
  const levelProgress = SecurityScoreCalculator.getLevelProgress(score);
  const rankColor = SecurityScoreCalculator.getRankColor(score.rank);
  const rankEmoji = SecurityScoreCalculator.getRankEmoji(score.rank);

  if (loading) {
    return (
      <View style={[styles.container, styles.centered]}>
        <Text style={styles.loadingText}>Loading...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.title}>Security Score</Text>
        <Text style={styles.subtitle}>Track your 2FA progress</Text>
      </View>

      {/* Score Card */}
      <View style={styles.scoreCard}>
        <View style={styles.scoreHeader}>
          <View style={styles.rankContainer}>
            <Text style={styles.rankEmoji}>{rankEmoji}</Text>
            <Text style={[styles.rankText, { color: rankColor }]}>{score.rank}</Text>
          </View>
          <Text style={styles.pointsText}>{score.totalPoints} pts</Text>
        </View>

        <View style={styles.progressContainer}>
          <View style={styles.progressBar}>
            <View
              style={[
                styles.progressFill,
                {
                  width: `${levelProgress * 100}%`,
                  backgroundColor: rankColor,
                },
              ]}
            />
          </View>
          <Text style={styles.progressText}>
            Level {score.level} • {score.completedServices}/{services.length} services secured
          </Text>
        </View>

        {nextRankInfo && (
          <Text style={styles.nextRankText}>
            {nextRankInfo.pointsNeeded} more points to reach {nextRankInfo.nextRank}
          </Text>
        )}
      </View>

      {/* Services List */}
      <View style={styles.servicesContainer}>
        <Text style={styles.servicesTitle}>Popular Services</Text>
        <Text style={styles.servicesSubtitle}>
          Secure these popular services to boost your score
        </Text>

        {services.map((service) => (
          <TouchableOpacity
            key={service.id}
            style={[
              styles.serviceCard,
              service.isCompleted && styles.serviceCardCompleted,
            ]}
            onPress={() => handleServicePress(service)}
            activeOpacity={0.7}
          >
            <View style={styles.serviceInfo}>
              <Text style={styles.serviceIcon}>{service.icon}</Text>
              <View style={styles.serviceDetails}>
                <Text style={styles.serviceName}>{service.name}</Text>
                <Text style={styles.serviceDescription}>{service.description}</Text>
              </View>
            </View>

            <View style={styles.serviceStatus}>
              <Text style={styles.servicePoints}>+{service.points}</Text>
              {service.isCompleted ? (
                <Ionicons
                  name="checkmark-circle"
                  size={24}
                  color={theme.colors.success}
                />
              ) : (
                <Ionicons
                  name="chevron-forward"
                  size={24}
                  color={theme.colors.textMuted}
                />
              )}
            </View>
          </TouchableOpacity>
        ))}
      </View>

      {/* Motivation Section */}
      <View style={styles.motivationCard}>
        <Ionicons name="shield-checkmark" size={32} color={theme.colors.primary} />
        <Text style={styles.motivationTitle}>Why 2FA Matters</Text>
        <Text style={styles.motivationText}>
          Two-Factor Authentication makes your accounts 99.9% more secure against unauthorized access.
          Even if someone gets your password, they still can't access your account without your second factor.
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
  loadingText: {
    fontSize: theme.typography.sizes.lg,
    color: theme.colors.textSecondary,
  },
  scoreCard: {
    backgroundColor: theme.colors.surface,
    margin: theme.spacing.lg,
    marginTop: 0,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
    ...theme.shadows.medium,
  },
  scoreHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.lg,
  },
  rankContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rankEmoji: {
    fontSize: 32,
    marginRight: theme.spacing.sm,
  },
  rankText: {
    fontSize: theme.typography.sizes.lg,
    fontWeight: theme.typography.weights.bold,
  },
  pointsText: {
    fontSize: theme.typography.sizes.xl,
    fontWeight: theme.typography.weights.bold,
    color: theme.colors.primary,
  },
  progressContainer: {
    marginBottom: theme.spacing.md,
  },
  progressBar: {
    height: 8,
    backgroundColor: theme.colors.border,
    borderRadius: 4,
    marginBottom: theme.spacing.sm,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 4,
  },
  progressText: {
    fontSize: theme.typography.sizes.sm,
    color: theme.colors.textSecondary,
    textAlign: 'center',
  },
  nextRankText: {
    fontSize: theme.typography.sizes.sm,
    color: theme.colors.textMuted,
    textAlign: 'center',
    fontStyle: 'italic',
  },
  servicesContainer: {
    padding: theme.spacing.lg,
    paddingTop: 0,
  },
  servicesTitle: {
    fontSize: theme.typography.sizes.xl,
    fontWeight: theme.typography.weights.bold,
    color: theme.colors.text,
    marginBottom: theme.spacing.xs,
  },
  servicesSubtitle: {
    fontSize: theme.typography.sizes.md,
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.lg,
  },
  serviceCard: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  serviceCardCompleted: {
    borderColor: theme.colors.success,
    backgroundColor: `${theme.colors.success}10`,
  },
  serviceInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  serviceIcon: {
    fontSize: 24,
    marginRight: theme.spacing.md,
  },
  serviceDetails: {
    flex: 1,
  },
  serviceName: {
    fontSize: theme.typography.sizes.md,
    fontWeight: theme.typography.weights.semibold,
    color: theme.colors.text,
    marginBottom: theme.spacing.xs,
  },
  serviceDescription: {
    fontSize: theme.typography.sizes.sm,
    color: theme.colors.textSecondary,
  },
  serviceStatus: {
    alignItems: 'center',
  },
  servicePoints: {
    fontSize: theme.typography.sizes.sm,
    fontWeight: theme.typography.weights.medium,
    color: theme.colors.primary,
    marginBottom: theme.spacing.xs,
  },
  motivationCard: {
    backgroundColor: theme.colors.surface,
    margin: theme.spacing.lg,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.lg,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  motivationTitle: {
    fontSize: theme.typography.sizes.lg,
    fontWeight: theme.typography.weights.semibold,
    color: theme.colors.text,
    marginVertical: theme.spacing.md,
    textAlign: 'center',
  },
  motivationText: {
    fontSize: theme.typography.sizes.md,
    color: theme.colors.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
  },
});