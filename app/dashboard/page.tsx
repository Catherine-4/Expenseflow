'use client';

import {
  Wallet,
  CalendarDays,
  TrendingUp,
  Receipt,
  ArrowUpRight,
  Layers,
  Gauge,
} from 'lucide-react';
import { AppShell } from '@/components/layout/app-shell';
import { StatCard } from '@/components/common/stat-card';
import { DashboardSkeleton } from '@/components/common/loading-skeleton';
import { QuickAddExpense } from '@/components/dashboard/quick-add-expense';
import { RecentTransactions } from '@/components/dashboard/recent-transactions';
import { MonthlyTrendChart } from '@/components/charts/monthly-trend-chart';
import { CategoryPieChart } from '@/components/charts/category-pie-chart';
import { WeeklySpendingChart } from '@/components/charts/weekly-spending-chart';
import { useExpenses } from '@/hooks/use-expenses';
import { useDashboardStats } from '@/hooks/use-dashboard-stats';
import { formatCurrency } from '@/utils/format';
import { getCategory } from '@/constants/categories';

export default function DashboardPage() {
  const { expenses, isLoading } = useExpenses();
  const { stats, categoryBreakdown, monthlyTrend, weeklySpending, recentTransactions } =
    useDashboardStats(expenses);

  return (
    <AppShell showSearch={false}>
      <div className="mx-auto max-w-7xl space-y-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="font-display text-2xl font-semibold tracking-tight">
              Dashboard
            </h1>
            <p className="text-sm text-muted-foreground">
              A snapshot of your spending, updated in real time.
            </p>
          </div>
          <QuickAddExpense />
        </div>

        {isLoading ? (
          <DashboardSkeleton />
        ) : (
          <>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <StatCard
                label="Total Expenses"
                value={formatCurrency(stats.totalExpenses)}
                icon={Wallet}
                accent="primary"
              />
              <StatCard
                label="Today's Spending"
                value={formatCurrency(stats.todaySpending)}
                icon={CalendarDays}
                accent="accent"
              />
              <StatCard
                label="Monthly Spending"
                value={formatCurrency(stats.monthlySpending)}
                icon={TrendingUp}
                accent="warning"
              />
              <StatCard
                label="Transactions"
                value={String(stats.transactionCount)}
                icon={Receipt}
                accent="success"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <StatCard
                label="Largest Expense"
                value={
                  stats.largestExpense
                    ? formatCurrency(stats.largestExpense.amount)
                    : '—'
                }
                subtext={stats.largestExpense?.description}
                icon={ArrowUpRight}
                accent="danger"
              />
              <StatCard
                label="Most Used Category"
                value={
                  stats.mostUsedCategory
                    ? getCategory(stats.mostUsedCategory).label
                    : '—'
                }
                icon={Layers}
                accent="primary"
              />
              <StatCard
                label="Average Daily Spend"
                value={formatCurrency(stats.averageDailySpend)}
                subtext="This month, so far"
                icon={Gauge}
                accent="accent"
              />
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <MonthlyTrendChart data={monthlyTrend} />
              <CategoryPieChart data={categoryBreakdown} />
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
              <div className="lg:col-span-1">
                <WeeklySpendingChart data={weeklySpending} />
              </div>
              <div className="lg:col-span-2">
                <RecentTransactions expenses={recentTransactions} />
              </div>
            </div>
          </>
        )}
      </div>
    </AppShell>
  );
}
