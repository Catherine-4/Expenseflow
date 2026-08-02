'use client';

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import type { DailySpendingPoint } from '@/types/expense';
import { formatCurrency, formatCurrencyCompact } from '@/utils/format';
import { ChartCard } from '@/components/charts/chart-card';

interface DailySpendingChartProps {
  data: DailySpendingPoint[];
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

export function DailySpendingChart({ data }: DailySpendingChartProps) {
  const hasData = data.some((d) => d.total > 0);

  return (
    <ChartCard
      title="Daily Spending"
      description="Last 30 days"
      isEmpty={!hasData}
    >
      <ResponsiveContainer width="100%" height={280}>
        <LineChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} className="stroke-border" />
          <XAxis
            dataKey="date"
            tick={{ fontSize: 11 }}
            tickLine={false}
            axisLine={false}
            interval="preserveStartEnd"
          />
          <YAxis
            tickFormatter={(val) => formatCurrencyCompact(val)}
            tick={{ fontSize: 12 }}
            tickLine={false}
            axisLine={false}
            width={64}
          />
          <Tooltip content={<CustomTooltip />} />
          <Line
            type="monotone"
            dataKey="total"
            stroke="#3b82f6"
            strokeWidth={2.5}
            dot={false}
            activeDot={{ r: 5 }}
            animationDuration={700}
          />
        </LineChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}
