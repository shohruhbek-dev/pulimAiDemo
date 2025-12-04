
import { Integration, Transaction, ChartDataPoint, Notification } from './types';

export const COLORS = {
  primary: '#2D6CDF',
  secondary: '#111827',
  accent: '#60A5FA',
  success: '#10B981',
  danger: '#EF4444',
  textLight: '#F3F4F6',
  textDark: '#1F2937',
  purple: '#8B5CF6',
  orange: '#F97316'
};

export const TRANSLATIONS = {
  en: {
    dashboard: "Dashboard",
    analytics: "Analytics",
    documents: "Documents",
    payments: "Payments",
    integrations: "Integrations",
    settings: "Settings",
    assistant: "Pulim Assistant",
    subscription: "Subscription",
    totalBalance: "Total Balance",
    companyLiquidity: "Company Liquidity",
    monthlySpending: "Monthly Spending",
    netProfit: "Net Profit",
    recentActivity: "Recent Activity",
    viewAll: "View All",
    switchMode: "Switch to",
    welcome: "Welcome back",
    actionRequired: "Action Required",
  },
  uz: {
    dashboard: "Boshqaruv Paneli",
    analytics: "Tahlil",
    documents: "Hujjatlar",
    payments: "To'lovlar",
    integrations: "Integratsiyalar",
    settings: "Sozlamalar",
    assistant: "Pulim Yordamchi",
    subscription: "Obuna",
    totalBalance: "Umumiy Balans",
    companyLiquidity: "Kompaniya Likvidligi",
    monthlySpending: "Oylik Xarajat",
    netProfit: "Sof Foyda",
    recentActivity: "So'nggi Faoliyat",
    viewAll: "Barchasini Ko'rish",
    switchMode: "O'tish",
    welcome: "Xush kelibsiz",
    actionRequired: "Harakat Talab Etiladi",
  },
  ru: {
    dashboard: "Дашборд",
    analytics: "Аналитика",
    documents: "Документы",
    payments: "Платежи",
    integrations: "Интеграции",
    settings: "Настройки",
    assistant: "Ассистент Pulim",
    subscription: "Подписка",
    totalBalance: "Общий Баланс",
    companyLiquidity: "Ликвидность Компании",
    monthlySpending: "Ежемесячные Расходы",
    netProfit: "Чистая Прибыль",
    recentActivity: "Недавняя Активность",
    viewAll: "Посмотреть Все",
    switchMode: "Переключить на",
    welcome: "С возвращением",
    actionRequired: "Требуется Действие",
  }
};

export const MOCK_NOTIFICATIONS: Notification[] = [
  { id: '1', title: 'Tax Deadline Alert', message: 'Quarterly tax payment due in 2 days.', time: '1 hr ago', isRead: false, type: 'alert' },
  { id: '2', title: 'Salary Received', message: 'Incoming transfer of 15,000,000 UZS from Employer.', time: '5 hrs ago', isRead: false, type: 'success' },
  { id: '3', title: 'New Feature', message: 'Try the new AI Contract scanner in Documents.', time: '1 day ago', isRead: true, type: 'info' },
];

export const MOCK_TRANSACTIONS: Transaction[] = [
  { id: '1', title: 'Korzinka.uz', amount: -450000, date: 'Today, 14:30', category: 'Groceries', type: 'expense', logo: '🛒', status: 'completed' },
  { id: '2', title: 'Yandex Go', amount: -25000, date: 'Today, 09:15', category: 'Transport', type: 'expense', logo: '🚖', status: 'completed' },
  { id: '3', title: 'Salary (UzCard)', amount: 15000000, date: 'Yesterday', category: 'Income', type: 'income', logo: '💰', status: 'completed' },
  { id: '4', title: 'Uzum Market', amount: -120000, date: 'Yesterday', category: 'Shopping', type: 'expense', logo: '🛍️', status: 'completed' },
  { id: '5', title: 'Netflix Sub', amount: -150000, date: '2 days ago', category: 'Entertainment', type: 'expense', logo: '🎬', status: 'completed' },
];

export const MOCK_BUSINESS_TRANSACTIONS: Transaction[] = [
  { id: '1', title: 'Office Rent', amount: -5000000, date: 'Today', category: 'Rent', type: 'expense', logo: '🏢', status: 'completed' },
  { id: '2', title: 'Client Payment #402', amount: 8500000, date: 'Today', category: 'Revenue', type: 'income', logo: '💼', status: 'completed' },
  { id: '3', title: 'Tax Payment (DSI)', amount: -1200000, date: 'Yesterday', category: 'Tax', type: 'expense', logo: '🏛️', status: 'completed' },
  { id: '4', title: 'Server Costs', amount: -2400000, date: '3 days ago', category: 'Operations', type: 'expense', logo: '💻', status: 'completed' },
];

export const INTEGRATIONS_LIST: Integration[] = [
  { id: 'click', name: 'Click', logo: '⚡', connected: true, type: 'payment' },
  { id: 'payme', name: 'Payme', logo: '💸', connected: true, type: 'payment' },
  { id: 'uzum', name: 'Uzum Pay', logo: '🍇', connected: false, type: 'payment' },
  { id: 'soliq', name: 'Soliq (Tax)', logo: '🏛️', connected: false, type: 'tax' },
  { id: 'humo', name: 'Humo', logo: '💳', connected: true, type: 'bank' },
];

export const EXPENSE_DATA: ChartDataPoint[] = [
  { name: 'Food', value: 35 },
  { name: 'Transport', value: 20 },
  { name: 'Rent', value: 30 },
  { name: 'Ent', value: 15 },
];

export const REVENUE_DATA: ChartDataPoint[] = [
  { name: 'Mon', income: 4000, expense: 2400, profit: 1600 },
  { name: 'Tue', income: 3000, expense: 1398, profit: 1602 },
  { name: 'Wed', income: 2000, expense: 9800, profit: -7800 },
  { name: 'Thu', income: 2780, expense: 3908, profit: -1128 },
  { name: 'Fri', income: 1890, expense: 4800, profit: -2910 },
  { name: 'Sat', income: 2390, expense: 3800, profit: -1410 },
  { name: 'Sun', income: 3490, expense: 4300, profit: -810 },
];

export const CASHFLOW_DATA: ChartDataPoint[] = [
  { name: 'Jan', value: 12000 },
  { name: 'Feb', value: 14000 },
  { name: 'Mar', value: 11000 },
  { name: 'Apr', value: 18000 },
  { name: 'May', value: 16000 },
  { name: 'Jun', value: 22000 },
];
