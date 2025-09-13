'use client';

import { Line, LineChart, ResponsiveContainer, XAxis, YAxis, Tooltip, Legend } from 'recharts';
import {
  ChartConfig,
  ChartContainer,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from '@/components/ui/chart';

const priceData = [
  { month: 'Jan', wheat: 2000, rice: 3400 },
  { month: 'Feb', wheat: 2050, rice: 3450 },
  { month: 'Mar', wheat: 2100, rice: 3500 },
  { month: 'Apr', wheat: 2150, rice: 3550 },
  { month: 'May', wheat: 2120, rice: 3600 },
  { month: 'Jun', wheat: 2080, rice: 3580 },
];

const chartConfig = {
  wheat: {
    label: 'Wheat',
    color: 'hsl(var(--primary))',
  },
  rice: {
    label: 'Rice',
    color: 'hsl(var(--accent))',
  },
} satisfies ChartConfig;

export default function PriceTrendsChart() {
  return (
    <ChartContainer config={chartConfig} className="min-h-[250px] w-full">
      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={priceData} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
          <XAxis
            dataKey="month"
            stroke="hsl(var(--muted-foreground))"
            fontSize={12}
            tickLine={false}
            axisLine={false}
          />
          <YAxis
            stroke="hsl(var(--muted-foreground))"
            fontSize={12}
            tickLine={false}
            axisLine={false}
            tickFormatter={(value) => `₹${value / 1000}k`}
          />
          <Tooltip content={<ChartTooltipContent />} />
          <Legend content={<ChartLegendContent />} />
          <Line type="monotone" dataKey="wheat" stroke="var(--color-wheat)" strokeWidth={2} dot={false} />
          <Line type="monotone" dataKey="rice" stroke="var(--color-rice)" strokeWidth={2} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
}
