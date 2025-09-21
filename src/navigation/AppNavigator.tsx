import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { AuthenticatorScreen } from '../screens/AuthenticatorScreen';
import { AddAccountScreen } from '../screens/AddAccountScreen';
import { QRScannerScreen } from '../screens/QRScannerScreen';
import { SecurityScoreScreen } from '../screens/SecurityScoreScreen';
import { SettingsScreen } from '../screens/SettingsScreen';
import { RootTabParamList, AuthenticatorStackParamList } from '../types';
import { theme } from '../utils/theme';

const Tab = createBottomTabNavigator<RootTabParamList>();
const AuthenticatorStack = createNativeStackNavigator<AuthenticatorStackParamList>();

const AuthenticatorStackNavigator = () => {
  return (
    <AuthenticatorStack.Navigator
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: theme.colors.background },
      }}
    >
      <AuthenticatorStack.Screen 
        name="AuthenticatorMain" 
        component={AuthenticatorScreen} 
      />
      <AuthenticatorStack.Screen 
        name="AddAccount" 
        component={AddAccountScreen}
        options={{
          presentation: 'modal',
          animation: 'slide_from_bottom',
        }}
      />
      <AuthenticatorStack.Screen 
        name="QRScanner" 
        component={QRScannerScreen}
        options={{
          presentation: 'modal',
          animation: 'slide_from_bottom',
        }}
      />
    </AuthenticatorStack.Navigator>
  );
};

export const AppNavigator = () => {
  return (
    <NavigationContainer
      theme={{
        dark: true,
        colors: {
          primary: theme.colors.primary,
          background: theme.colors.background,
          card: theme.colors.surface,
          text: theme.colors.text,
          border: theme.colors.border,
          notification: theme.colors.error,
        },
        fonts: {
          regular: {
            fontFamily: theme.typography.fontFamily,
            fontWeight: theme.typography.weights.regular,
          },
          medium: {
            fontFamily: theme.typography.fontFamily,
            fontWeight: theme.typography.weights.medium,
          },
          bold: {
            fontFamily: theme.typography.fontFamily,
            fontWeight: theme.typography.weights.bold,
          },
          heavy: {
            fontFamily: theme.typography.fontFamily,
            fontWeight: theme.typography.weights.bold,
          },
        },
      }}
    >
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarIcon: ({ focused, color, size }) => {
            let iconName: string;

            if (route.name === 'Authenticator') {
              iconName = focused ? 'shield-checkmark' : 'shield-checkmark-outline';
            } else if (route.name === 'SecurityScore') {
              iconName = focused ? 'trophy' : 'trophy-outline';
            } else {
              iconName = focused ? 'settings' : 'settings-outline';
            }

            return <Ionicons name={iconName as any} size={size} color={color} />;
          },
          tabBarActiveTintColor: theme.colors.primary,
          tabBarInactiveTintColor: theme.colors.textMuted,
          tabBarStyle: {
            backgroundColor: theme.colors.surface,
            borderTopColor: theme.colors.border,
            borderTopWidth: 1,
            paddingBottom: 8,
            paddingTop: 8,
            height: 80,
          },
          tabBarLabelStyle: {
            fontSize: 12,
            fontWeight: '500',
            marginTop: 4,
          },
        })}
      >
        <Tab.Screen 
          name="Authenticator" 
          component={AuthenticatorStackNavigator}
          options={{
            tabBarLabel: 'Authenticator',
          }}
        />
        <Tab.Screen 
          name="SecurityScore" 
          component={SecurityScoreScreen}
          options={{
            tabBarLabel: 'Score',
          }}
        />
        <Tab.Screen 
          name="Settings" 
          component={SettingsScreen}
          options={{
            tabBarLabel: 'Settings',
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
};