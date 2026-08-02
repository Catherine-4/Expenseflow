'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { toast } from 'sonner';
import { expenseService } from '@/services/expense.service';
import type { Expense, ExpenseInput, ExpenseUpdate } from '@/types/expense';

interface ExpenseContextValue {
  expenses: Expense[];
  isLoading: boolean;
  error: string | null;
  addExpense: (input: ExpenseInput) => Expense | null;
  editExpense: (id: string, patch: ExpenseUpdate) => Expense | null;
  removeExpense: (id: string) => void;
  restoreExpense: (expense: Expense) => void;
}

const ExpenseContext = createContext<ExpenseContextValue | undefined>(
  undefined,
);

/**
 * Single provider owning the canonical list of expenses in memory,
 * synced to localStorage via expenseService. Every page/component reads
 * and mutates expenses exclusively through this context so there is one
 * source of truth and no risk of components drifting out of sync.
 */
export function ExpenseProvider({ children }: { children: ReactNode }) {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const result = expenseService.getAll();
    if (result.success) {
      setExpenses(result.data);
    } else {
      setError(result.error);
      toast.error(result.error);
    }
    setIsLoading(false);
  }, []);

  const addExpense = useCallback((input: ExpenseInput): Expense | null => {
    const result = expenseService.create(input);
    if (!result.success) {
      toast.error(result.error);
      return null;
    }
    setExpenses((prev) => [result.data, ...prev]);
    toast.success('Expense added.');
    return result.data;
  }, []);

  const editExpense = useCallback(
    (id: string, patch: ExpenseUpdate): Expense | null => {
      const result = expenseService.update(id, patch);
      if (!result.success) {
        toast.error(result.error);
        return null;
      }
      setExpenses((prev) =>
        prev.map((e) => (e.id === id ? result.data : e)),
      );
      toast.success('Expense updated.');
      return result.data;
    },
    [],
  );

  const removeExpense = useCallback(
    (id: string) => {
      const toRemove = expenses.find((e) => e.id === id);
      const result = expenseService.delete(id);
      if (!result.success) {
        toast.error(result.error);
        return;
      }
      setExpenses(result.data);

      if (toRemove) {
        toast('Expense deleted.', {
          action: {
            label: 'Undo',
            onClick: () => restoreExpense(toRemove),
          },
        });
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [expenses],
  );

  const restoreExpense = useCallback((expense: Expense) => {
    const result = expenseService.create({
      date: expense.date,
      description: expense.description,
      category: expense.category,
      amount: expense.amount,
      notes: expense.notes,
    });
    if (result.success) {
      setExpenses((prev) => [result.data, ...prev]);
      toast.success('Expense restored.');
    }
  }, []);

  const value = useMemo(
    () => ({
      expenses,
      isLoading,
      error,
      addExpense,
      editExpense,
      removeExpense,
      restoreExpense,
    }),
    [expenses, isLoading, error, addExpense, editExpense, removeExpense, restoreExpense],
  );

  return (
    <ExpenseContext.Provider value={value}>
      {children}
    </ExpenseContext.Provider>
  );
}

export function useExpenseContext(): ExpenseContextValue {
  const context = useContext(ExpenseContext);
  if (!context) {
    throw new Error(
      'useExpenseContext must be used within an ExpenseProvider.',
    );
  }
  return context;
}
