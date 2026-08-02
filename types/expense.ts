/**
 * Core domain types for the ExpenseFlow application.
 * These types are the single source of truth for the shape of an expense
 * and are consumed across services, hooks, components and validation schemas.
 */

export type CategoryId =
  | 'food'
  | 'transport'
  | 'shopping'
  | 'rent'
  | 'utilities'
  | 'entertainment'
  | 'education'
  | 'medical'
  | 'salary'
  | 'savings'
  | 'investment'
  | 'other';

export interface Category {
  id: CategoryId;
  label: string;
  color: string;
  bgClass: string;
  textClass: string;
  borderClass: string;
  icon: string;
}

export interface Expense {
  id: string;
  date: string;
  description: string;
  category: CategoryId;
  amount: number;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export type ExpenseInput = Omit<
  Expense,
  'id' | 'createdAt' | 'updatedAt'
>;

export type ExpenseUpdate = Partial<ExpenseInput>;

export type SortField = 'date' | 'amount' | 'description' | 'category';
export type SortDirection = 'asc' | 'desc';

export interface SortConfig {
  field: SortField;
  direction: SortDirection;
}

export interface AmountRange {
  min: number | null;
  max: number | null;
}

export interface DateRange {
  start: string | null;
  end: string | null;
}

export interface ExpenseFilters {
  search: string;
  categories: CategoryId[];
  dateRange: DateRange;
  amountRange: AmountRange;
}

export const DEFAULT_FILTERS: ExpenseFilters = {
  search: '',
  categories: [],
  dateRange: { start: null, end: null },
  amountRange: { min: null, max: null },
};

export interface PaginationConfig {
  page: number;
  pageSize: number;
}

export interface DashboardStats {
  totalExpenses: number;
  todaySpending: number;
  monthlySpending: number;
  transactionCount: number;
  largestExpense: Expense | null;
  mostUsedCategory: CategoryId | null;
  averageDailySpend: number;
}

export interface CategoryBreakdown {
  category: CategoryId;
  total: number;
  count: number;
  percentage: number;
}

export interface MonthlyTrendPoint {
  month: string;
  total: number;
}

export interface WeeklySpendingPoint {
  day: string;
  total: number;
}

export interface DailySpendingPoint {
  date: string;
  total: number;
}
