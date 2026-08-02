'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { ExpenseForm } from '@/components/forms/expense-form';
import type { ExpenseFormValues } from '@/lib/validations';
import type { Expense } from '@/types/expense';

interface ExpenseFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initialValues?: Expense;
  onSubmit: (values: ExpenseFormValues) => void;
}

export function ExpenseFormDialog({
  open,
  onOpenChange,
  initialValues,
  onSubmit,
}: ExpenseFormDialogProps) {
  const isEditing = !!initialValues;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{isEditing ? 'Edit expense' : 'Add expense'}</DialogTitle>
          <DialogDescription>
            {isEditing
              ? 'Update the details of this expense.'
              : 'Record a new expense. It is saved to this browser only.'}
          </DialogDescription>
        </DialogHeader>
        <ExpenseForm
          initialValues={initialValues}
          submitLabel={isEditing ? 'Save changes' : 'Add expense'}
          onCancel={() => onOpenChange(false)}
          onSubmit={(values) => {
            onSubmit(values);
            onOpenChange(false);
          }}
        />
      </DialogContent>
    </Dialog>
  );
}
