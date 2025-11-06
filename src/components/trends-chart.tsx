'use client';

import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Tooltip, Legend } from 'recharts';
import {
  ChartContainer,
  ChartTooltipContent,
} from '@/components/ui/chart';
import type { ChartConfig } from '@/components/ui/chart';

interface TrendsChartProps {
  data: any[];
  config: ChartConfig;
}

export default function TrendsChart({ data, config }: TrendsChartProps) {
  return (
    <ChartContainer config={config} className="min-h-[200px] w-full">
      <BarChart accessibilityLayer data={data}>
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="university"
          tickLine={false}
          tickMargin={10}
          axisLine={false}
          tickFormatter={(value) => value.slice(0, 3)}
        />
        <YAxis />
        <Tooltip cursor={false} content={<ChartTooltipContent />} />
        <Legend />
        <Bar dataKey="Sökande" fill="var(--color-Sökande)" radius={4} />
        <Bar dataKey="Antagna" fill="var(--color-Antagna)" radius={4} />
      </BarChart>
    </ChartContainer>
  );
}
