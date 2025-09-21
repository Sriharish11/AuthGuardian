import { SecurityScore, SecurityService } from '../types';

export class SecurityScoreCalculator {
  static calculateScore(services: SecurityService[]): SecurityScore {
    const completedServices = services.filter(service => service.isCompleted);
    const totalPoints = completedServices.reduce((sum, service) => sum + service.points, 0);
    const completedCount = completedServices.length;
    
    const { rank, level } = this.getRankAndLevel(totalPoints, completedCount);
    
    return {
      totalPoints,
      completedServices: completedCount,
      rank,
      level,
    };
  }

  private static getRankAndLevel(points: number, completedServices: number): { rank: string; level: number } {
    if (points >= 800) {
      return { rank: 'Authentication Master', level: 5 };
    } else if (points >= 600) {
      return { rank: 'Security Expert', level: 4 };
    } else if (points >= 400) {
      return { rank: 'Security Guardian', level: 3 };
    } else if (points >= 200) {
      return { rank: 'Security Enthusiast', level: 2 };
    } else if (points > 0) {
      return { rank: 'Security Beginner', level: 1 };
    } else {
      return { rank: 'Security Novice', level: 0 };
    }
  }

  static getNextRankInfo(currentScore: SecurityScore): { nextRank: string; pointsNeeded: number } | null {
    const currentPoints = currentScore.totalPoints;
    
    if (currentPoints < 200) {
      return { nextRank: 'Security Beginner', pointsNeeded: 200 - currentPoints };
    } else if (currentPoints < 400) {
      return { nextRank: 'Security Enthusiast', pointsNeeded: 400 - currentPoints };
    } else if (currentPoints < 600) {
      return { nextRank: 'Security Guardian', pointsNeeded: 600 - currentPoints };
    } else if (currentPoints < 800) {
      return { nextRank: 'Security Expert', pointsNeeded: 800 - currentPoints };
    } else if (currentPoints < 1000) {
      return { nextRank: 'Authentication Master', pointsNeeded: 1000 - currentPoints };
    }
    
    return null; // Max rank achieved
  }

  static getLevelProgress(currentScore: SecurityScore): number {
    const currentPoints = currentScore.totalPoints;
    
    if (currentPoints < 200) {
      return currentPoints / 200;
    } else if (currentPoints < 400) {
      return (currentPoints - 200) / 200;
    } else if (currentPoints < 600) {
      return (currentPoints - 400) / 200;
    } else if (currentPoints < 800) {
      return (currentPoints - 600) / 200;
    } else if (currentPoints < 1000) {
      return (currentPoints - 800) / 200;
    }
    
    return 1; // Max level
  }

  static getRankColor(rank: string): string {
    switch (rank) {
      case 'Authentication Master':
        return '#FFD700'; // Gold
      case 'Security Expert':
        return '#C0C0C0'; // Silver
      case 'Security Guardian':
        return '#CD7F32'; // Bronze
      case 'Security Enthusiast':
        return '#4C9EFF'; // Blue
      case 'Security Beginner':
        return '#00E676'; // Green
      default:
        return '#7A7A95'; // Gray
    }
  }

  static getRankEmoji(rank: string): string {
    switch (rank) {
      case 'Authentication Master':
        return '👑';
      case 'Security Expert':
        return '🛡️';
      case 'Security Guardian':
        return '🔐';
      case 'Security Enthusiast':
        return '🚀';
      case 'Security Beginner':
        return '🌱';
      default:
        return '🔰';
    }
  }
}