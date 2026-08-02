'use client';

import { useMemo, useState, useCallback } from 'react';
import type {
  Expense,
  ExpenseFilters,
  PaginationConfig,
  SortConfig,
} from '@/types/expense';
import { DEFAULT_FILTERS } from '@/types/expense';
import { filterExpenses, paginate, sortExpenses } from '@/utils/filter-sort';
import { DEFAULT_PAGE_SIZE } from '@/constants/app';

interface UseExpenseFiltersResult {
  filters: ExpenseFilters;
  setFilters: (filters: ExpenseFilters) => void;
  sort: SortConfig;
  setSort: (sort: SortConfig) => void;
  pagination: PaginationConfig;
  setPage: (page: number) => void;
  setPageSize: (pageSize: number) => void;
  filteredExpenses: Expense[];
  paginatedExpenses: Expense[];
  totalPages: number;
  resetFilters: () => void;
}

/**
 * Orchestrates search + filter + sort + pagination for the Expenses page
 * as a single composable hook. Keeping this logic out of the page
 * component keeps the component focused purely on rendering.
 */
export function useExpenseFilters(
  expenses: Expense[],
): UseExpenseFiltersResult {
  const [filters, setFiltersState] = useState<ExpenseFilters>(DEFAULT_FILTERS);
  const [sort, setSort] = useState<SortConfig>({
    field: 'date',
    direction: 'desc',
  });
  const [pagination, setPagination] = useState<PaginationConfig>({
    page: 1,
    pageSize: DEFAULT_PAGE_SIZE,
  });

  const setFilters = useCallback((next: ExpenseFilters) => {
    setFiltersState(next);
    setPagination((prev) => ({ ...prev, page: 1 }));
  }, []);

  const resetFilters = useCallback(() => {
    setFiltersState(DEFAULT_FILTERS);
    setPagination((prev) => ({ ...prev, page: 1 }));
  }, []);

  const setPage = useCallback((page: number) => {
    setPagination((prev) => ({ ...prev, page }));
  }, []);

  const setPageSize = useCallback((pageSize: number) => {
    setPagination({ page: 1, pageSize });
  }, []);

  const filteredExpenses = useMemo(() => {
    const filtered = filterExpenses(expenses, filters);
    return sortExpenses(filtered, sort);
  }, [expenses, filters, sort]);

  const totalPages = Math.max(
    Math.ceil(filteredExpenses.length / pagination.pageSize),
    1,
  );

  const paginatedExpenses = useMemo(
    () => paginate(filteredExpenses, pagination.page, pagination.pageSize),
    [filteredExpenses, pagination.page, pagination.pageSize],
  );

  return {
    filters,
    setFilters,
    sort,
    setSort,
    pagination,
    setPage,
    setPageSize,
    filteredExpenses,
    paginatedExpenses,
    totalPages,
    resetFilters,
  };
}
