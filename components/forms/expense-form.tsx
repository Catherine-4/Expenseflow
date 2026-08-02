'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { expenseFormSchema, type ExpenseFormValues } from '@/lib/validations';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { CATEGORY_LIST } from '@/constants/categories';
import { todayIsoDate } from '@/utils/format';
import type { Expense } from '@/types/expense';

interface ExpenseFormProps {
  initialValues?: Expense;
  onSubmit: (values: ExpenseFormValues) => void;
  onCancel: () => void;
  submitLabel?: string;
}

/**
 * Shared form used for both creating and editing an expense. When
 * `initialValues` is provided the form is pre-populated for editing;
 * otherwise it defaults to today's date and an empty description.
 */
export function ExpenseForm({
  initialValues,
  onSubmit,
  onCancel,
  submitLabel = 'Save expense',
}: ExpenseFormProps) {
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<ExpenseFormValues>({
    resolver: zodResolver(expenseFormSchema),
    defaultValues: {
      date: initialValues?.date ?? todayIsoDate(),
      description: initialValues?.description ?? '',
      category: initialValues?.category ?? 'food',
      amount: initialValues?.amount ?? undefined,
      notes: initialValues?.notes ?? '',
    },
  });

  const category = watch('category');

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-4"
      noValidate
    >
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label htmlFor="date">Date</Label>
          <Input
            id="date"
            type="date"
            {...register('date')}
            aria-invalid={!!errors.date}
            aria-describedby={errors.date ? 'date-error' : undefined}
          />
          {errors.date && (
            <p id="date-error" className="text-xs text-danger" role="alert">
              {errors.date.message}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="amount">Amount (UGX)</Label>
          <Input
            id="amount"
            type="number"
            step="0.01"
            placeholder="0.00"
            {...register('amount')}
            aria-invalid={!!errors.amount}
            aria-describedby={errors.amount ? 'amount-error' : undefined}
          />
          {errors.amount && (
            <p id="amount-error" className="text-xs text-danger" role="alert">
              {errors.amount.message}
            </p>
          )}
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="description">Description</Label>
        <Input
          id="description"
          placeholder="e.g. Grocery shopping at Nakumatt"
          {...register('description')}
          aria-invalid={!!errors.description}
          aria-describedby={errors.description ? 'description-error' : undefined}
        />
        {errors.description && (
          <p id="description-error" className="text-xs text-danger" role="alert">
            {errors.description.message}
          </p>
        )}
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="category">Category</Label>
        <Select
          value={category}
          onValueChange={(val) => setValue('category', val as ExpenseFormValues['category'], { shouldValidate: true })}
        >
          <SelectTrigger id="category" aria-invalid={!!errors.category}>
            <SelectValue placeholder="Select a category" />
          </SelectTrigger>
          <SelectContent>
            {CATEGORY_LIST.map((cat) => (
              <SelectItem key={cat.id} value={cat.id}>
                {cat.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {errors.category && (
          <p className="text-xs text-danger" role="alert">
            {errors.category.message}
          </p>
        )}
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="notes">Notes (optional)</Label>
        <Textarea
          id="notes"
          placeholder="Any additional context..."
          rows={3}
          {...register('notes')}
        />
        {errors.notes && (
          <p className="text-xs text-danger" role="alert">
            {errors.notes.message}
          </p>
        )}
      </div>

      <div className="flex justify-end gap-2 pt-2">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" disabled={isSubmitting}>
          {submitLabel}
        </Button>
      </div>
    </form>
  );
}
