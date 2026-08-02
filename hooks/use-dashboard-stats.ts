'use client';

import { useMemo } from 'react';
import type { Expense } from '@/types/expense';
import {
  computeCategoryBreakdown,
  computeDashboardStats,
  computeMonthlyTrend,
  computeWeeklySpending,
} from '@/utils/analytics';

/**
 * Memoizes every dashboard-facing derived statistic so re-renders caused
 * by unrelated state (e.g. theme toggle) don't recompute aggregations
 * over the full expense list.
 */
export function useDashboardStats(expenses: Expense[]) {
  const stats = useMemo(() => computeDashboardStats(expenses), [expenses]);
  const categoryBreakdown = useMemo(
    () => computeCategoryBreakdown(expenses),
    [expenses],
  );
  const monthlyTrend = useMemo(
    () => computeMonthlyTrend(expenses),
    [expenses],
  );
  const weeklySpending = useMemo(
    () => computeWeeklySpending(expenses),
    [expenses],
  );

  const recentTransactions = useMemo(
    () =>
      [...expenses]
        .sort(
          (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
        )
        .slice(0, 5),
    [expenses],
  );

  return {
    stats,
    categoryBreakdown,
    monthlyTrend,
    weeklySpending,
    recentTransactions,
  };
}
