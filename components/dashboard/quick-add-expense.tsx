'use client';

import { useState } from 'react';
import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ExpenseFormDialog } from '@/components/forms/expense-form-dialog';
import { useExpenses } from '@/hooks/use-expenses';
import type { ExpenseFormValues } from '@/lib/validations';
import type { CategoryId } from '@/types/expense';

export function QuickAddExpense() {
  const [open, setOpen] = useState(false);
  const { addExpense } = useExpenses();

  function handleSubmit(values: ExpenseFormValues) {
    addExpense({
      date: values.date,
      description: values.description,
      category: values.category as CategoryId,
      amount: values.amount,
      notes: values.notes,
    });
  }

  return (
    <>
      <Button onClick={() => setOpen(true)}>
        <Plus className="mr-2 h-4 w-4" />
        Quick Add Expense
      </Button>
      <ExpenseFormDialog
        open={open}
        onOpenChange={setOpen}
        onSubmit={handleSubmit}
      />
    </>
  );
}
