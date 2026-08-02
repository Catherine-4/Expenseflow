import type { Category, CategoryId } from '@/types/expense';

/**
 * Single source of truth for all expense categories.
 * Each category carries the visual metadata (color token, Tailwind classes,
 * icon name) needed to render consistent badges, charts and form options
 * anywhere in the application.
 *
 * Icon names map to lucide-react component names and are resolved via
 * the `getCategoryIcon` helper in `lib/icon-map.ts` to avoid importing
 * every lucide icon into this constants file.
 */
export const CATEGORIES: Record<CategoryId, Category> = {
  food: {
    id: 'food',
    label: 'Food',
    color: '#f97316',
    bgClass: 'bg-orange-50 dark:bg-orange-500/10',
    textClass: 'text-orange-700 dark:text-orange-400',
    borderClass: 'border-orange-200 dark:border-orange-500/20',
    icon: 'UtensilsCrossed',
  },
  transport: {
    id: 'transport',
    label: 'Transport',
    color: '#3b82f6',
    bgClass: 'bg-blue-50 dark:bg-blue-500/10',
    textClass: 'text-blue-700 dark:text-blue-400',
    borderClass: 'border-blue-200 dark:border-blue-500/20',
    icon: 'Car',
  },
  shopping: {
    id: 'shopping',
    label: 'Shopping',
    color: '#ec4899',
    bgClass: 'bg-pink-50 dark:bg-pink-500/10',
    textClass: 'text-pink-700 dark:text-pink-400',
    borderClass: 'border-pink-200 dark:border-pink-500/20',
    icon: 'ShoppingBag',
  },
  rent: {
    id: 'rent',
    label: 'Rent',
    color: '#8b5cf6',
    bgClass: 'bg-violet-50 dark:bg-violet-500/10',
    textClass: 'text-violet-700 dark:text-violet-400',
    borderClass: 'border-violet-200 dark:border-violet-500/20',
    icon: 'Home',
  },
  utilities: {
    id: 'utilities',
    label: 'Utilities',
    color: '#06b6d4',
    bgClass: 'bg-cyan-50 dark:bg-cyan-500/10',
    textClass: 'text-cyan-700 dark:text-cyan-400',
    borderClass: 'border-cyan-200 dark:border-cyan-500/20',
    icon: 'Zap',
  },
  entertainment: {
    id: 'entertainment',
    label: 'Entertainment',
    color: '#d946ef',
    bgClass: 'bg-fuchsia-50 dark:bg-fuchsia-500/10',
    textClass: 'text-fuchsia-700 dark:text-fuchsia-400',
    borderClass: 'border-fuchsia-200 dark:border-fuchsia-500/20',
    icon: 'Clapperboard',
  },
  education: {
    id: 'education',
    label: 'Education',
    color: '#6366f1',
    bgClass: 'bg-indigo-50 dark:bg-indigo-500/10',
    textClass: 'text-indigo-700 dark:text-indigo-400',
    borderClass: 'border-indigo-200 dark:border-indigo-500/20',
    icon: 'GraduationCap',
  },
  medical: {
    id: 'medical',
    label: 'Medical',
    color: '#ef4444',
    bgClass: 'bg-red-50 dark:bg-red-500/10',
    textClass: 'text-red-700 dark:text-red-400',
    borderClass: 'border-red-200 dark:border-red-500/20',
    icon: 'HeartPulse',
  },
  salary: {
    id: 'salary',
    label: 'Salary',
    color: '#16a34a',
    bgClass: 'bg-green-50 dark:bg-green-500/10',
    textClass: 'text-green-700 dark:text-green-400',
    borderClass: 'border-green-200 dark:border-green-500/20',
    icon: 'Wallet',
  },
  savings: {
    id: 'savings',
    label: 'Savings',
    color: '#10b981',
    bgClass: 'bg-emerald-50 dark:bg-emerald-500/10',
    textClass: 'text-emerald-700 dark:text-emerald-400',
    borderClass: 'border-emerald-200 dark:border-emerald-500/20',
    icon: 'PiggyBank',
  },
  investment: {
    id: 'investment',
    label: 'Investment',
    color: '#0ea5e9',
    bgClass: 'bg-sky-50 dark:bg-sky-500/10',
    textClass: 'text-sky-700 dark:text-sky-400',
    borderClass: 'border-sky-200 dark:border-sky-500/20',
    icon: 'TrendingUp',
  },
  other: {
    id: 'other',
    label: 'Other',
    color: '#64748b',
    bgClass: 'bg-slate-50 dark:bg-slate-500/10',
    textClass: 'text-slate-700 dark:text-slate-400',
    borderClass: 'border-slate-200 dark:border-slate-500/20',
    icon: 'MoreHorizontal',
  },
};

export const CATEGORY_LIST: Category[] = Object.values(CATEGORIES);

export const CATEGORY_IDS: CategoryId[] = CATEGORY_LIST.map((c) => c.id);

export function getCategory(id: CategoryId): Category {
  return CATEGORIES[id];
}
