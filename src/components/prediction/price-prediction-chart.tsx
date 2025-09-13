'use client';

import { Bar, ComposedChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis, Line } from 'recharts';
import { ChartConfig, ChartContainer, ChartTooltipContent } from '@/components/ui/chart';

const chartConfig = {
  price: {
    label: 'Price',
    color: 'hsl(var(--primary))',
  },
} satisfies ChartConfig;

interface PricePredictionChartProps {
  data: { date: string; price: number }[];
}

export default function PricePredictionChart({ data }: PricePredictionChartProps) {
  return (
    <ChartContainer config={chartConfig} className="min-h-[300px] w-full">
      <ResponsiveContainer width="100%" height={350}>
        <ComposedChart data={data} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis
            dataKey="date"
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
            tickFormatter={(value) => `₹${value}`}
          />
          <Tooltip
            content={<ChartTooltipContent indicator="dot" />}
            cursor={{ fill: 'hsl(var(--muted))', opacity: 0.5 }}
          />
          <Line type="monotone" dataKey="price" stroke="hsl(var(--accent))" strokeWidth={2} dot={true} />
          <Bar dataKey="price" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} barSize={30} />
        </ComposedChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
}
