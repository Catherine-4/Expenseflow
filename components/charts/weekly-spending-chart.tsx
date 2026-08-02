'use client';

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import type { WeeklySpendingPoint } from '@/types/expense';
import { formatCurrency, formatCurrencyCompact } from '@/utils/format';
import { ChartCard } from '@/components/charts/chart-card';

interface WeeklySpendingChartProps {
  data: WeeklySpendingPoint[];
}

function CustomTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: { value: number }[];
  label?: string;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg border border-border bg-popover px-3 py-2 text-xs shadow-card-hover">
      <p className="font-semibold">{label}</p>
      <p className="text-muted-foreground">{formatCurrency(payload[0]!.value)}</p>
    </div>
  );
}

export function WeeklySpendingChart({ data }: WeeklySpendingChartProps) {
  const hasData = data.some((d) => d.total > 0);

  return (
    <ChartCard
      title="Weekly Spending"
      description="Last 7 days"
      isEmpty={!hasData}
    >
      <ResponsiveContainer width="100%" height={240}>
        <BarChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} className="stroke-border" />
          <XAxis dataKey="day" tick={{ fontSize: 12 }} tickLine={false} axisLine={false} />
          <YAxis
            tickFormatter={(val) => formatCurrencyCompact(val)}
            tick={{ fontSize: 12 }}
            tickLine={false}
            axisLine={false}
            width={64}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'hsl(var(--muted))' }} />
          <Bar
            dataKey="total"
            fill="#10b981"
            radius={[6, 6, 0, 0]}
            animationDuration={600}
            maxBarSize={40}
          />
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}
