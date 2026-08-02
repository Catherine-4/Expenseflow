'use client';

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import type { CategoryBreakdown } from '@/types/expense';
import { getCategory } from '@/constants/categories';
import { formatCurrency, formatPercentage } from '@/utils/format';
import { ChartCard } from '@/components/charts/chart-card';

interface CategoryPieChartProps {
  data: CategoryBreakdown[];
}

interface TooltipPayloadItem {
  name: string;
  value: number;
  payload: { percentage: number };
}

function CustomTooltip({
  active,
  payload,
}: {
  active?: boolean;
  payload?: TooltipPayloadItem[];
}) {
  if (!active || !payload?.length) return null;
  const item = payload[0]!;

  return (
    <div className="rounded-lg border border-border bg-popover px-3 py-2 text-xs shadow-card-hover">
      <p className="font-semibold">{item.name}</p>
      <p className="text-muted-foreground">
        {formatCurrency(item.value)} ({formatPercentage(item.payload.percentage)})
      </p>
    </div>
  );
}

export function CategoryPieChart({ data }: CategoryPieChartProps) {
  const chartData = data.map((d) => ({
    name: getCategory(d.category).label,
    value: d.total,
    percentage: d.percentage,
    color: getCategory(d.category).color,
  }));

  return (
    <ChartCard
      title="Category Breakdown"
      description="Where your money goes"
      isEmpty={chartData.length === 0}
    >
      <ResponsiveContainer width="100%" height={280}>
        <PieChart>
          <Pie
            data={chartData}
            dataKey="value"
            nameKey="name"
            innerRadius={65}
            outerRadius={100}
            paddingAngle={2}
            animationDuration={600}
          >
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
          <Legend
            layout="vertical"
            verticalAlign="middle"
            align="right"
            iconType="circle"
            wrapperStyle={{ fontSize: 12 }}
          />
        </PieChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}
