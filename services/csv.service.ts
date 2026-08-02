import Papa from 'papaparse';
import { format } from 'date-fns';
import type { Expense } from '@/types/expense';
import { getCategory } from '@/constants/categories';

interface CsvRow {
  Date: string;
  Category: string;
  Description: string;
  Amount: string;
}

/**
 * Builds the CSV export filename in the required `expenses-yyyy-mm-dd.csv`
 * format, using today's date.
 */
export function buildExportFilename(date: Date = new Date()): string {
  return `expenses-${format(date, 'yyyy-MM-dd')}.csv`;
}

/**
 * Converts a list of expenses into CSV text with the required columns:
 * Date, Category, Description, Amount.
 */
export function expensesToCsv(expenses: Expense[]): string {
  const rows: CsvRow[] = expenses.map((expense) => ({
    Date: expense.date,
    Category: getCategory(expense.category).label,
    Description: expense.description,
    Amount: expense.amount.toFixed(2),
  }));

  return Papa.unparse(rows, {
    columns: ['Date', 'Category', 'Description', 'Amount'],
  });
}

/**
 * Triggers a client-side download of the given expenses as a CSV file.
 * Uses a Blob + temporary anchor element, which works entirely in the
 * browser with no server round-trip.
 */
export function downloadExpensesAsCsv(expenses: Expense[]): void {
  const csv = expensesToCsv(expenses);
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', buildExportFilename());
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
