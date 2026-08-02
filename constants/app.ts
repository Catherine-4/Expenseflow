export const APP_NAME = 'ExpenseFlow';
export const APP_TAGLINE = 'Track smarter. Spend wiser.';

export const STORAGE_KEYS = {
  EXPENSES: 'expenseflow:expenses',
  AUTH: 'expenseflow:auth',
  THEME: 'expenseflow:theme',
} as const;

export const STORAGE_VERSION = 1;

export const ROUTES = {
  DASHBOARD: '/dashboard',
  EXPENSES: '/expenses',
  ANALYTICS: '/analytics',
  EXPORT: '/export',
  SETTINGS: '/settings',
  LOGIN: '/login',
} as const;

export const NAV_ITEMS = [
  { label: 'Dashboard', href: ROUTES.DASHBOARD, icon: 'LayoutDashboard' },
  { label: 'Expenses', href: ROUTES.EXPENSES, icon: 'Receipt' },
  { label: 'Analytics', href: ROUTES.ANALYTICS, icon: 'BarChart3' },
  { label: 'Export', href: ROUTES.EXPORT, icon: 'Download' },
  { label: 'Settings', href: ROUTES.SETTINGS, icon: 'Settings' },
] as const;

export const DEFAULT_PAGE_SIZE = 10;
export const PAGE_SIZE_OPTIONS = [10, 25, 50, 100] as const;

export const MIN_DESCRIPTION_LENGTH = 3;
export const MAX_DESCRIPTION_LENGTH = 120;
export const MAX_NOTES_LENGTH = 280;
