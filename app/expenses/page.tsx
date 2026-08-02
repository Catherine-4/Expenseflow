'use client';

import { useEffect, useState } from 'react';
import { Plus } from 'lucide-react';
import { AppShell } from '@/components/layout/app-shell';
import { Button } from '@/components/ui/button';
import { FilterBar } from '@/components/common/filter-bar';
import { Pagination } from '@/components/common/pagination';
import { ExpenseTable } from '@/components/table/expense-table';
import { ExportButton } from '@/components/table/export-button';
import { ExpenseFormDialog } from '@/components/forms/expense-form-dialog';
import { TableSkeleton } from '@/components/common/loading-skeleton';
import { Card, CardContent } from '@/components/ui/card';
import { useExpenses } from '@/hooks/use-expenses';
import { useExpenseFilters } from '@/hooks/use-expense-filters';
import { useDebounce } from '@/hooks/use-debounce';
import type { ExpenseFormValues } from '@/lib/validations';
import type { CategoryId, Expense } from '@/types/expense';

export default function ExpensesPage() {
  const { expenses, isLoading, addExpense, editExpense, removeExpense } =
    useExpenses();

  const {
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
  } = useExpenseFilters(expenses);

  const [searchInput, setSearchInput] = useState('');
  const debouncedSearch = useDebounce(searchInput, 150);

  const [formOpen, setFormOpen] = useState(false);
  const [editingExpense, setEditingExpense] = useState<Expense | undefined>();

  // Sync debounced search text into the filters object.
  useEffect(() => {
    setFilters({ ...filters, search: debouncedSearch });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSearch]);

  function openAddDialog() {
    setEditingExpense(undefined);
    setFormOpen(true);
  }

  function openEditDialog(expense: Expense) {
    setEditingExpense(expense);
    setFormOpen(true);
  }

  function handleSubmit(values: ExpenseFormValues) {
    const payload = {
      date: values.date,
      description: values.description,
      category: values.category as CategoryId,
      amount: values.amount,
      notes: values.notes,
    };

    if (editingExpense) {
      editExpense(editingExpense.id, payload);
    } else {
      addExpense(payload);
    }
  }

  return (
    <AppShell
      searchValue={searchInput}
      onSearch={setSearchInput}
    >
      <div className="mx-auto max-w-7xl space-y-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="font-display text-2xl font-semibold tracking-tight">
              Expenses
            </h1>
            <p className="text-sm text-muted-foreground">
              {filteredExpenses.length} of {expenses.length} expenses shown
            </p>
          </div>
          <div className="flex gap-2">
            <ExportButton expenses={filteredExpenses} />
            <Button onClick={openAddDialog}>
              <Plus className="mr-2 h-4 w-4" />
              Add Expense
            </Button>
          </div>
        </div>

        <FilterBar
          filters={filters}
          onFiltersChange={setFilters}
          sort={sort}
          onSortChange={setSort}
          onReset={resetFilters}
        />

        <Card>
          <CardContent className="p-6">
            {isLoading ? (
              <TableSkeleton />
            ) : (
              <>
                <ExpenseTable
                  expenses={paginatedExpenses}
                  onEdit={openEditDialog}
                  onDelete={removeExpense}
                  onAddExpense={openAddDialog}
                />
                {filteredExpenses.length > 0 && (
                  <div className="mt-6">
                    <Pagination
                      page={pagination.page}
                      totalPages={totalPages}
                      pageSize={pagination.pageSize}
                      totalItems={filteredExpenses.length}
                      onPageChange={setPage}
                      onPageSizeChange={setPageSize}
                    />
                  </div>
                )}
              </>
            )}
          </CardContent>
        </Card>
      </div>

      <ExpenseFormDialog
        open={formOpen}
        onOpenChange={setFormOpen}
        initialValues={editingExpense}
        onSubmit={handleSubmit}
      />
    </AppShell>
  );
}
