
export enum AppMode {
  PERSONAL = 'FinHelp',
  BUSINESS = 'SmartBill'
}

export enum NavPath {
  ONBOARDING = 'onboarding',
  DASHBOARD = 'dashboard',
  ANALYTICS = 'analytics',
  DOCUMENTS = 'documents',
  PAYMENTS = 'payments',
  INTEGRATIONS = 'integrations',
  SETTINGS = 'settings',
  SUBSCRIPTION = 'subscription',
  CHAT = 'chat'
}

export type Language = 'en' | 'uz' | 'ru';

export interface User {
  name: string;
  avatar: string;
  email: string;
  phone: string;
  mode: AppMode;
  isPremium: boolean;
  currency: string;
  language: Language;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  time: string;
  isRead: boolean;
  type: 'alert' | 'info' | 'success';
}

export interface Transaction {
  id: string;
  title: string;
  amount: number;
  date: string;
  category: string;
  type: 'income' | 'expense';
  logo?: string;
  status?: 'pending' | 'completed' | 'failed';
}

export interface ChartDataPoint {
  name: string;
  value?: number;
  income?: number;
  expense?: number;
  profit?: number;
  [key: string]: any;
}

export interface Integration {
  id: string;
  name: string;
  logo: string;
  connected: boolean;
  type: 'bank' | 'tax' | 'payment';
}
