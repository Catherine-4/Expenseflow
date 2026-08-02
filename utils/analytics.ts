import {
  startOfMonth,
  startOfDay,
  isSameDay,
  isWithinInterval,
  parseISO,
  format,
  subDays,
  eachDayOfInterval,
  differenceInCalendarDays,
} from 'date-fns';
import type {
  CategoryBreakdown,
  DailySpendingPoint,
  DashboardStats,
  Expense,
  MonthlyTrendPoint,
  WeeklySpendingPoint,
} from '@/types/expense';
import { CATEGORY_LIST } from '@/constants/categories';

/**
 * Pure, framework-agnostic aggregation functions. Every function here
 * takes an Expense[] and derives a value — none of them touch storage,
 * React, or the DOM, which keeps them trivially unit-testable and
 * reusable across the dashboard and analytics pages.
 */

export function computeDashboardStats(expenses: Expense[]): DashboardStats {
  const today = startOfDay(new Date());
  const monthStart = startOfMonth(new Date());

  const totalExpenses = expenses.reduce((sum, e) => sum + e.amount, 0);

  const todaySpending = expenses
    .filter((e) => isSameDay(parseISO(e.date), today))
    .reduce((sum, e) => sum + e.amount, 0);

  const monthlyExpenses = expenses.filter((e) =>
    isWithinInterval(parseISO(e.date), { start: monthStart, end: new Date() }),
  );
  const monthlySpending = monthlyExpenses.reduce((sum, e) => sum + e.amount, 0);

  const largestExpense =
    expenses.length > 0
      ? expenses.reduce((max, e) => (e.amount > max.amount ? e : max))
      : null;

  const categoryCounts = new Map<string, number>();
  for (const e of expenses) {
    categoryCounts.set(e.category, (categoryCounts.get(e.category) ?? 0) + 1);
  }
  let mostUsedCategory: Expense['category'] | null = null;
  let maxCount = 0;
  for (const [category, count] of categoryCounts.entries()) {
    if (count > maxCount) {
      maxCount = count;
      mostUsedCategory = category as Expense['category'];
    }
  }

  const daysElapsedInMonth = Math.max(
    differenceInCalendarDays(new Date(), monthStart) + 1,
    1,
  );
  const averageDailySpend = monthlySpending / daysElapsedInMonth;

  return {
    totalExpenses,
    todaySpending,
    monthlySpending,
    transactionCount: expenses.length,
    largestExpense,
    mostUsedCategory,
    averageDailySpend,
  };
}

export function computeCategoryBreakdown(
  expenses: Expense[],
): CategoryBreakdown[] {
  const total = expenses.reduce((sum, e) => sum + e.amount, 0);
  const grouped = new Map<string, { total: number; count: number }>();

  for (const e of expenses) {
    const existing = grouped.get(e.category) ?? { total: 0, count: 0 };
    grouped.set(e.category, {
      total: existing.total + e.amount,
      count: existing.count + 1,
    });
  }

  return CATEGORY_LIST.map((cat) => {
    const entry = grouped.get(cat.id) ?? { total: 0, count: 0 };
    return {
      category: cat.id,
      total: entry.total,
      count: entry.count,
      percentage: total > 0 ? (entry.total / total) * 100 : 0,
    };
  })
    .filter((c) => c.count > 0)
    .sort((a, b) => b.total - a.total);
}

export function computeMonthlyTrend(
  expenses: Expense[],
  monthsBack = 6,
): MonthlyTrendPoint[] {
  const now = new Date();
  const buckets = new Map<string, number>();

  for (let i = monthsBack - 1; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    buckets.set(format(d, 'MMM yyyy'), 0);
  }

  for (const e of expenses) {
    const key = format(parseISO(e.date), 'MMM yyyy');
    if (buckets.has(key)) {
      buckets.set(key, buckets.get(key)! + e.amount);
    }
  }

  return Array.from(buckets.entries()).map(([month, total]) => ({
    month,
    total,
  }));
}

export function computeWeeklySpending(expenses: Expense[]): WeeklySpendingPoint[] {
  const last7Days = eachDayOfInterval({
    start: subDays(new Date(), 6),
    end: new Date(),
  });

  return last7Days.map((day) => {
    const total = expenses
      .filter((e) => isSameDay(parseISO(e.date), day))
      .reduce((sum, e) => sum + e.amount, 0);
    return { day: format(day, 'EEE'), total };
  });
}

export function computeDailySpending(
  expenses: Expense[],
  daysBack = 30,
): DailySpendingPoint[] {
  const days = eachDayOfInterval({
    start: subDays(new Date(), daysBack - 1),
    end: new Date(),
  });

  return days.map((day) => {
    const total = expenses
      .filter((e) => isSameDay(parseISO(e.date), day))
      .reduce((sum, e) => sum + e.amount, 0);
    return { date: format(day, 'MMM d'), total };
  });
}
