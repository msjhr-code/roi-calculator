import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
  ResponsiveContainer,
} from 'recharts';
import type { CashFlowPoint } from '../types';
import './CashFlowChart.css';

interface Props {
  data: CashFlowPoint[];
  period: number;
}

function formatAxisValue(value: number): string {
  if (Math.abs(value) >= 1_000_000) {
    return `₹${(value / 1_000_000).toFixed(1)}M`;
  }
  if (Math.abs(value) >= 1_000) {
    return `₹${(value / 1_000).toFixed(0)}K`;
  }
  return `₹${value}`;
}

interface TooltipPayload {
  value: number;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: TooltipPayload[];
  label?: number;
}

function CustomTooltip({ active, payload, label }: CustomTooltipProps) {
  if (!active || !payload || payload.length === 0) return null;
  const value = payload[0].value;
  return (
    <div className="chart-tooltip">
      <p className="tooltip-month">Month {label}</p>
      <p className={`tooltip-value ${value >= 0 ? 'positive' : 'negative'}`}>
        {value < 0 ? '-' : '+'}₹
        {Math.abs(value).toLocaleString('en-US')}
      </p>
    </div>
  );
}

export function CashFlowChart({ data, period }: Props) {
  // Determine dot visibility: show only first, last, and break-even adjacent points
  const allValues = data.map((d) => d.cumulative);
  const minVal = Math.min(...allValues);
  const maxVal = Math.max(...allValues);
  // add 10% padding
  const padding = (maxVal - minVal) * 0.1 || 5000;
  const yMin = minVal - padding;
  const yMax = maxVal + padding;

  return (
    <div className="chart-container">
      <h2 className="chart-title">Cumulative Cash Flow</h2>
      <p className="chart-subtitle">
        Month-by-month over {period} months &mdash; dashed line = break-even ($0)
      </p>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart
          data={data}
          margin={{ top: 8, right: 20, left: 10, bottom: 8 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
          <XAxis
            dataKey="month"
            tickLine={false}
            axisLine={{ stroke: '#cbd5e1' }}
            tick={{ fontSize: 12, fill: '#64748b' }}
            label={{
              value: 'Month',
              position: 'insideBottomRight',
              offset: -8,
              fontSize: 12,
              fill: '#94a3b8',
            }}
          />
          <YAxis
            tickFormatter={formatAxisValue}
            tickLine={false}
            axisLine={false}
            tick={{ fontSize: 12, fill: '#64748b' }}
            domain={[yMin, yMax]}
            width={68}
          />
          <Tooltip content={<CustomTooltip />} />
          {/* Break-even reference line */}
          <ReferenceLine
            y={0}
            stroke="#94a3b8"
            strokeDasharray="6 4"
            strokeWidth={1.5}
            label={{
              value: 'Break-even',
              position: 'insideTopRight',
              fontSize: 11,
              fill: '#94a3b8',
            }}
          />
          <Line
            type="monotone"
            dataKey="cumulative"
            stroke="#6366f1"
            strokeWidth={2.5}
            dot={false}
            activeDot={{ r: 5, fill: '#6366f1', stroke: '#fff', strokeWidth: 2 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
