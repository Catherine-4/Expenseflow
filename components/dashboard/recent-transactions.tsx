import Link from 'next/link';
import { Receipt } from 'lucide-react';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { CategoryBadge } from '@/components/common/category-badge';
import { EmptyState } from '@/components/common/empty-state';
import { Button } from '@/components/ui/button';
import { formatCurrency, formatDate } from '@/utils/format';
import { ROUTES } from '@/constants/app';
import type { Expense } from '@/types/expense';

interface RecentTransactionsProps {
  expenses: Expense[];
}

export function RecentTransactions({ expenses }: RecentTransactionsProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0">
        <CardTitle>Recent Transactions</CardTitle>
        <Button variant="ghost" size="sm" asChild>
          <Link href={ROUTES.EXPENSES}>View all</Link>
        </Button>
      </CardHeader>
      <CardContent>
        {expenses.length === 0 ? (
          <EmptyState
            icon={Receipt}
            title="No transactions yet"
            description="Expenses you add will show up here."
          />
        ) : (
          <ul className="divide-y divide-border">
            {expenses.map((expense) => (
              <li
                key={expense.id}
                className="flex items-center justify-between gap-4 py-3 first:pt-0 last:pb-0"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium">
                    {expense.description}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {formatDate(expense.date)}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-3">
                  <CategoryBadge categoryId={expense.category} />
                  <span className="font-mono text-sm font-semibold tabular-nums">
                    {formatCurrency(expense.amount)}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
