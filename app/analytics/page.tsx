'use client';

import {
  ArrowUpRight,
  ArrowDownRight,
  Gauge,
  CalendarClock,
  Hash,
} from 'lucide-react';
import { AppShell } from '@/components/layout/app-shell';
import { StatCard } from '@/components/common/stat-card';
import { DashboardSkeleton } from '@/components/common/loading-skeleton';
import { CategoryPieChart } from '@/components/charts/category-pie-chart';
import { MonthlyTrendChart } from '@/components/charts/monthly-trend-chart';
import { DailySpendingChart } from '@/components/charts/daily-spending-chart';
import { useExpenses } from '@/hooks/use-expenses';
import { useAnalytics } from '@/hooks/use-analytics';
import { formatCurrency, formatDate } from '@/utils/format';

export default function AnalyticsPage() {
  const { expenses, isLoading } = useExpenses();
  const { categoryBreakdown, monthlyTrend, dailySpending, summary } =
    useAnalytics(expenses);

  return (
    <AppShell showSearch={false}>
      <div className="mx-auto max-w-7xl space-y-6">
        <div>
          <h1 className="font-display text-2xl font-semibold tracking-tight">
            Analytics
          </h1>
          <p className="text-sm text-muted-foreground">
            Deeper insight into your spending patterns.
          </p>
        </div>

        {isLoading ? (
          <DashboardSkeleton />
        ) : (
          <>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <StatCard
                label="Highest Expense"
                value={
                  summary.highestExpense
                    ? formatCurrency(summary.highestExpense.amount)
                    : '—'
                }
                subtext={summary.highestExpense?.description}
                icon={ArrowUpRight}
                accent="danger"
              />
              <StatCard
                label="Lowest Expense"
                value={
                  summary.lowestExpense
                    ? formatCurrency(summary.lowestExpense.amount)
                    : '—'
                }
                subtext={summary.lowestExpense?.description}
                icon={ArrowDownRight}
                accent="success"
              />
              <StatCard
                label="Average Daily Spend"
                value={formatCurrency(summary.averageDailySpend)}
                icon={Gauge}
                accent="accent"
              />
              <StatCard
                label="Transaction Count"
                value={String(summary.transactionCount)}
                icon={Hash}
                accent="primary"
              />
            </div>

            {summary.mostExpensiveMonth && (
              <StatCard
                label="Most Expensive Month"
                value={formatDate(`${summary.mostExpensiveMonth}-01`, 'MMMM yyyy')}
                icon={CalendarClock}
                accent="warning"
              />
            )}

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <CategoryPieChart data={categoryBreakdown} />
              <MonthlyTrendChart data={monthlyTrend} />
            </div>

            <DailySpendingChart data={dailySpending} />
          </>
        )}
      </div>
    </AppShell>
  );
}
