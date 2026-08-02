import { z } from 'zod';
import { CATEGORY_IDS } from '@/constants/categories';
import {
  MIN_DESCRIPTION_LENGTH,
  MAX_DESCRIPTION_LENGTH,
  MAX_NOTES_LENGTH,
} from '@/constants/app';

/**
 * Single source of truth for expense form validation. Used by
 * react-hook-form via the zodResolver, so client-side validation and the
 * TypeScript types for form values stay in sync automatically.
 */
export const expenseFormSchema = z.object({
  date: z
    .string()
    .min(1, 'Date is required.')
    .refine((val) => !Number.isNaN(new Date(val).getTime()), {
      message: 'Please enter a valid date.',
    }),
  description: z
    .string()
    .trim()
    .min(
      MIN_DESCRIPTION_LENGTH,
      `Description must be at least ${MIN_DESCRIPTION_LENGTH} characters.`,
    )
    .max(
      MAX_DESCRIPTION_LENGTH,
      `Description must be under ${MAX_DESCRIPTION_LENGTH} characters.`,
    ),
  category: z.enum(CATEGORY_IDS as [string, ...string[]], {
    errorMap: () => ({ message: 'Please select a category.' }),
  }),
  amount: z.coerce
    .number({ invalid_type_error: 'Amount must be a number.' })
    .positive('Amount must be greater than zero.')
    .max(1_000_000_000, 'Amount is unrealistically large.'),
  notes: z
    .string()
    .trim()
    .max(MAX_NOTES_LENGTH, `Notes must be under ${MAX_NOTES_LENGTH} characters.`)
    .optional()
    .or(z.literal('')),
});

export type ExpenseFormValues = z.infer<typeof expenseFormSchema>;

export const authFormSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters.'),
  email: z.string().trim().email('Please enter a valid email address.'),
});

export type AuthFormValues = z.infer<typeof authFormSchema>;
