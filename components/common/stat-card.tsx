import type { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Card, CardContent } from '@/components/ui/card';

interface StatCardProps {
  label: string;
  value: string;
  icon: LucideIcon;
  accent?: 'primary' | 'accent' | 'success' | 'warning' | 'danger';
  subtext?: string;
}

const ACCENT_STYLES: Record<
  NonNullable<StatCardProps['accent']>,
  { icon: string; glow: string }
> = {
  primary: {
    icon: 'bg-primary-50 text-primary-600 dark:bg-primary-500/10 dark:text-primary-400',
    glow: 'from-primary-500/10',
  },
  accent: {
    icon: 'bg-accent-50 text-accent-600 dark:bg-accent-500/10 dark:text-accent-400',
    glow: 'from-accent-500/10',
  },
  success: {
    icon: 'bg-green-50 text-green-600 dark:bg-green-500/10 dark:text-green-400',
    glow: 'from-green-500/10',
  },
  warning: {
    icon: 'bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400',
    glow: 'from-amber-500/10',
  },
  danger: {
    icon: 'bg-red-50 text-red-600 dark:bg-red-500/10 dark:text-red-400',
    glow: 'from-red-500/10',
  },
};

/**
 * Core dashboard building block. Every top-of-dashboard metric (Total
 * Expenses, Today's Spending, etc.) renders through this single
 * component so visual language stays consistent across all eight stats.
 */
export function StatCard({
  label,
  value,
  icon: Icon,
  accent = 'primary',
  subtext,
}: StatCardProps) {
  const styles = ACCENT_STYLES[accent];

  return (
    <Card className="group relative overflow-hidden hover:shadow-card-hover">
      <div
        className={cn(
          'pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-gradient-to-br to-transparent opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100',
          styles.glow,
        )}
        aria-hidden="true"
      />
      <CardContent className="relative flex items-start justify-between gap-4 p-5">
        <div className="min-w-0">
          <p className="text-sm font-medium text-muted-foreground">{label}</p>
          <p className="mt-1.5 truncate font-display text-2xl font-semibold tracking-tight">
            {value}
          </p>
          {subtext && (
            <p className="mt-1 text-xs text-muted-foreground">{subtext}</p>
          )}
        </div>
        <div
          className={cn(
            'flex h-10 w-10 shrink-0 items-center justify-center rounded-xl',
            styles.icon,
          )}
        >
          <Icon className="h-5 w-5" />
        </div>
      </CardContent>
    </Card>
  );
}
