import { format, parseISO, isValid } from 'date-fns';

const currencyFormatter = new Intl.NumberFormat('en-UG', {
  style: 'currency',
  currency: 'UGX',
  maximumFractionDigits: 0,
});

const compactCurrencyFormatter = new Intl.NumberFormat('en-UG', {
  style: 'currency',
  currency: 'UGX',
  notation: 'compact',
  maximumFractionDigits: 1,
});

export function formatCurrency(amount: number): string {
  return currencyFormatter.format(amount);
}

export function formatCurrencyCompact(amount: number): string {
  return compactCurrencyFormatter.format(amount);
}

export function formatDate(dateString: string, pattern = 'MMM d, yyyy'): string {
  const parsed = parseISO(dateString);
  if (!isValid(parsed)) return dateString;
  return format(parsed, pattern);
}

export function formatDateShort(dateString: string): string {
  return formatDate(dateString, 'MMM d');
}

export function formatPercentage(value: number, fractionDigits = 0): string {
  return `${value.toFixed(fractionDigits)}%`;
}

export function todayIsoDate(): string {
  return format(new Date(), 'yyyy-MM-dd');
}
