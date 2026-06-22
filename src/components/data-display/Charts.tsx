import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { palette } from '@/tokens/colors';
import { formatCompactCurrency } from '@/lib/format';
import type { CompensationRecord, CompetencyScore } from '@/types';

const chartColors = {
  base: palette.primary[800],
  bonus: palette.primary[500],
  equity: palette.accent.gold,
  grid: palette.neutral[200],
  axis: palette.neutral[500],
  candidate: palette.primary[700],
  benchmark: palette.accent.sage,
};

const tooltipStyle = {
  borderRadius: 8,
  border: `1px solid ${palette.neutral[200]}`,
  boxShadow: '0 8px 24px rgba(11,21,38,0.08)',
  fontSize: 13,
  padding: '8px 12px',
} as const;

/* ----------------------------- Compensation chart ----------------------------- */

export function CompensationChart({ data }: { data: CompensationRecord[] }) {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <BarChart data={data} margin={{ top: 8, right: 8, left: 8, bottom: 0 }} barGap={4}>
        <CartesianGrid vertical={false} stroke={chartColors.grid} />
        <XAxis dataKey="year" tickLine={false} axisLine={false} tick={{ fill: chartColors.axis, fontSize: 12 }} />
        <YAxis
          tickFormatter={(v) => formatCompactCurrency(v)}
          tickLine={false}
          axisLine={false}
          tick={{ fill: chartColors.axis, fontSize: 12 }}
          width={56}
        />
        <Tooltip
          contentStyle={tooltipStyle}
          formatter={(v: number, name) => [formatCompactCurrency(v), String(name)]}
          cursor={{ fill: palette.neutral[100] }}
        />
        <Legend iconType="circle" wrapperStyle={{ fontSize: 12, paddingTop: 8 }} />
        <Bar dataKey="base" stackId="comp" name="Base" fill={chartColors.base} radius={[0, 0, 0, 0]} />
        <Bar dataKey="bonus" stackId="comp" name="Bonus" fill={chartColors.bonus} />
        <Bar dataKey="equity" stackId="comp" name="Equity" fill={chartColors.equity} radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}

/* ------------------------------ Leadership radar ------------------------------ */

export function LeadershipRadar({ data }: { data: CompetencyScore[] }) {
  return (
    <ResponsiveContainer width="100%" height={320}>
      <RadarChart data={data} outerRadius="72%">
        <PolarGrid stroke={chartColors.grid} />
        <PolarAngleAxis dataKey="competency" tick={{ fill: chartColors.axis, fontSize: 11 }} />
        <PolarRadiusAxis domain={[0, 100]} tick={false} axisLine={false} />
        <Radar
          name="Peer benchmark"
          dataKey="benchmark"
          stroke={chartColors.benchmark}
          fill={chartColors.benchmark}
          fillOpacity={0.18}
        />
        <Radar
          name="Candidate"
          dataKey="score"
          stroke={chartColors.candidate}
          fill={chartColors.candidate}
          fillOpacity={0.3}
        />
        <Legend iconType="circle" wrapperStyle={{ fontSize: 12, paddingTop: 8 }} />
        <Tooltip contentStyle={tooltipStyle} />
      </RadarChart>
    </ResponsiveContainer>
  );
}

/* --------------------------------- Sparkline ---------------------------------- */

export function Sparkline({
  data,
  tone = 'brand',
  height = 48,
}: {
  data: { value: number }[];
  tone?: 'brand' | 'success' | 'error';
  height?: number;
}) {
  const stroke =
    tone === 'success' ? palette.semantic.success : tone === 'error' ? palette.semantic.error : palette.primary[600];
  const id = `spark-${tone}`;
  return (
    <ResponsiveContainer width="100%" height={height}>
      <AreaChart data={data} margin={{ top: 2, right: 0, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={stroke} stopOpacity={0.25} />
            <stop offset="100%" stopColor={stroke} stopOpacity={0} />
          </linearGradient>
        </defs>
        <Area type="monotone" dataKey="value" stroke={stroke} strokeWidth={2} fill={`url(#${id})`} />
      </AreaChart>
    </ResponsiveContainer>
  );
}

/* ------------------------------- Trend line chart ------------------------------ */

export function TrendChart({
  data,
  dataKeys,
}: {
  data: Record<string, number | string>[];
  dataKeys: { key: string; label: string; color?: string }[];
}) {
  const colors = [palette.primary[700], palette.accent.gold, palette.accent.sage];
  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data} margin={{ top: 8, right: 12, left: 8, bottom: 0 }}>
        <CartesianGrid vertical={false} stroke={chartColors.grid} />
        <XAxis dataKey="label" tickLine={false} axisLine={false} tick={{ fill: chartColors.axis, fontSize: 12 }} />
        <YAxis tickLine={false} axisLine={false} tick={{ fill: chartColors.axis, fontSize: 12 }} width={40} />
        <Tooltip contentStyle={tooltipStyle} cursor={{ stroke: palette.neutral[300] }} />
        <Legend iconType="circle" wrapperStyle={{ fontSize: 12, paddingTop: 8 }} />
        {dataKeys.map((dk, i) => (
          <Line
            key={dk.key}
            type="monotone"
            dataKey={dk.key}
            name={dk.label}
            stroke={dk.color ?? colors[i % colors.length]}
            strokeWidth={2}
            dot={false}
          />
        ))}
      </LineChart>
    </ResponsiveContainer>
  );
}

export { Cell as ChartCell };
