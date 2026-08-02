'use client';

import { useMemo } from 'react';
import type { Expense } from '@/types/expense';
import {
  computeCategoryBreakdown,
  computeDailySpending,
  computeMonthlyTrend,
} from '@/utils/analytics';

export function useAnalytics(expenses: Expense[]) {
  const categoryBreakdown = useMemo(
    () => computeCategoryBreakdown(expenses),
    [expenses],
  );

  const monthlyTrend = useMemo(
    () => computeMonthlyTrend(expenses, 12),
    [expenses],
  );

  const dailySpending = useMemo(
    () => computeDailySpending(expenses, 30),
    [expenses],
  );

  const summary = useMemo(() => {
    if (expenses.length === 0) {
      return {
        highestExpense: null as Expense | null,
        lowestExpense: null as Expense | null,
        averageDailySpend: 0,
        mostExpensiveMonth: null as string | null,
        transactionCount: 0,
      };
    }

    const highestExpense = expenses.reduce((max, e) =>
      e.amount > max.amount ? e : max,
    );
    const lowestExpense = expenses.reduce((min, e) =>
      e.amount < min.amount ? e : min,
    );

    const total = expenses.reduce((sum, e) => sum + e.amount, 0);
    const uniqueDays = new Set(expenses.map((e) => e.date)).size;
    const averageDailySpend = uniqueDays > 0 ? total / uniqueDays : 0;

    const monthTotals = new Map<string, number>();
    for (const e of expenses) {
      const monthKey = e.date.slice(0, 7);
      monthTotals.set(monthKey, (monthTotals.get(monthKey) ?? 0) + e.amount);
    }
    let mostExpensiveMonth: string | null = null;
    let maxTotal = -Infinity;
    for (const [month, total] of monthTotals.entries()) {
      if (total > maxTotal) {
        maxTotal = total;
        mostExpensiveMonth = month;
      }
    }

    return {
      highestExpense,
      lowestExpense,
      averageDailySpend,
      mostExpensiveMonth,
      transactionCount: expenses.length,
    };
  }, [expenses]);

  return { categoryBreakdown, monthlyTrend, dailySpending, summary };
}
