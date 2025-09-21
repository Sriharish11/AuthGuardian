import { NavigationProp } from '@react-navigation/native';

export interface Account {
  id: string;
  serviceName: string;
  secretKey: string;
  createdAt: number;
}

export interface SecurityService {
  id: string;
  name: string;
  description: string;
  points: number;
  icon: string;
  isCompleted: boolean;
}

export interface SecurityScore {
  totalPoints: number;
  completedServices: number;
  rank: string;
  level: number;
}

export type RootTabParamList = {
  Authenticator: undefined;
  SecurityScore: undefined;
  Settings: undefined;
};

export type AuthenticatorStackParamList = {
  AuthenticatorMain: undefined;
  AddAccount: undefined;
  QRScanner: undefined;
};

export type AuthenticatorScreenNavigationProp = NavigationProp<AuthenticatorStackParamList>;