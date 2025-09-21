export const theme = {
  colors: {
    // Dark theme with blue/green accents
    background: '#0F0F23',
    surface: '#1A1A2E',
    surfaceVariant: '#252547',
    primary: '#00E676', // Green to match logo shield
    secondary: '#4CAF50', // Secondary green
    tertiary: '#7C4DFF',
    text: '#FFFFFF',
    textSecondary: '#B0B0C9',
    textMuted: '#7A7A95',
    border: '#2A2A45',
    success: '#00E676',
    warning: '#FFB74D',
    error: '#FF6B6B',
    gradientStart: '#1A1A2E',
    gradientEnd: '#0F0F23',
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
  },
  borderRadius: {
    sm: 8,
    md: 12,
    lg: 16,
    xl: 20,
    full: 999,
  },
  typography: {
    fontFamily: 'Inter',
    sizes: {
      xs: 12,
      sm: 14,
      md: 16,
      lg: 18,
      xl: 22,
      xxl: 28,
      xxxl: 34,
    },
    weights: {
      regular: '400',
      medium: '500',
      semibold: '600',
      bold: '700',
    } as const,
  },
  shadows: {
    small: {
      shadowColor: '#000000',
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 2,
    },
    medium: {
      shadowColor: '#000000',
      shadowOffset: {
        width: 0,
        height: 4,
      },
      shadowOpacity: 0.15,
      shadowRadius: 8,
      elevation: 4,
    },
    large: {
      shadowColor: '#000000',
      shadowOffset: {
        width: 0,
        height: 8,
      },
      shadowOpacity: 0.2,
      shadowRadius: 16,
      elevation: 8,
    },
  },
};

export type Theme = typeof theme;