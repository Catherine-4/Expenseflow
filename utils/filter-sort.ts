import { isWithinInterval, parseISO } from 'date-fns';
import type { Expense, ExpenseFilters, SortConfig } from '@/types/expense';
import { getCategory } from '@/constants/categories';

/**
 * Instant search across description, category label, amount and date.
 * Kept as a pure function so it can be memoized in the hook layer and
 * unit-tested independently of React.
 */
export function searchExpenses(expenses: Expense[], query: string): Expense[] {
  const trimmed = query.trim().toLowerCase();
  if (!trimmed) return expenses;

  return expenses.filter((expense) => {
    const categoryLabel = getCategory(expense.category).label.toLowerCase();
    return (
      expense.description.toLowerCase().includes(trimmed) ||
      categoryLabel.includes(trimmed) ||
      expense.amount.toString().includes(trimmed) ||
      expense.date.includes(trimmed)
    );
  });
}

export function filterExpenses(
  expenses: Expense[],
  filters: ExpenseFilters,
): Expense[] {
  let result = searchExpenses(expenses, filters.search);

  if (filters.categories.length > 0) {
    result = result.filter((e) => filters.categories.includes(e.category));
  }

  if (filters.dateRange.start || filters.dateRange.end) {
    result = result.filter((e) => {
      const date = parseISO(e.date);
      const start = filters.dateRange.start
        ? parseISO(filters.dateRange.start)
        : new Date(0);
      const end = filters.dateRange.end
        ? parseISO(filters.dateRange.end)
        : new Date(8640000000000000);
      return isWithinInterval(date, { start, end });
    });
  }

  if (filters.amountRange.min !== null) {
    result = result.filter((e) => e.amount >= filters.amountRange.min!);
  }

  if (filters.amountRange.max !== null) {
    result = result.filter((e) => e.amount <= filters.amountRange.max!);
  }

  return result;
}

export function sortExpenses(
  expenses: Expense[],
  sort: SortConfig,
): Expense[] {
  const sorted = [...expenses].sort((a, b) => {
    let comparison = 0;

    switch (sort.field) {
      case 'date':
        comparison = new Date(a.date).getTime() - new Date(b.date).getTime();
        break;
      case 'amount':
        comparison = a.amount - b.amount;
        break;
      case 'description':
        comparison = a.description.localeCompare(b.description);
        break;
      case 'category':
        comparison = a.category.localeCompare(b.category);
        break;
    }

    return sort.direction === 'asc' ? comparison : -comparison;
  });

  return sorted;
}

export function paginate<T>(items: T[], page: number, pageSize: number): T[] {
  const start = (page - 1) * pageSize;
  return items.slice(start, start + pageSize);
}
