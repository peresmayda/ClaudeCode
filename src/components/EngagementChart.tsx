import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts'
import { monthlyEngagement } from '../data/mockData'

interface TooltipProps {
  active?: boolean
  payload?: { value: number; name: string; color: string }[]
  label?: string
}

function CustomTooltip({ active, payload, label }: TooltipProps) {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white border border-gray-200 rounded-xl shadow-lg px-4 py-3 min-w-[160px]">
        <p className="text-xs font-semibold text-gray-500 mb-2">{label} 2024</p>
        {payload.map((p) => (
          <div key={p.name} className="flex items-center justify-between gap-4 text-sm">
            <span className="font-medium" style={{ color: p.color }}>
              {p.name.charAt(0).toUpperCase() + p.name.slice(1)}
            </span>
            <span className="font-bold text-gray-800">
              {p.value.toLocaleString()}
            </span>
          </div>
        ))}
      </div>
    )
  }
  return null
}

interface LegendPayload {
  value: string
  color: string
}

function CustomLegend({ payload }: { payload?: LegendPayload[] }) {
  if (!payload) return null
  return (
    <div className="flex items-center justify-end gap-5 pr-2">
      {payload.map((p) => (
        <div key={p.value} className="flex items-center gap-1.5">
          <span
            className="inline-block w-6 h-0.5 rounded"
            style={{ background: p.color }}
          />
          <span className="text-xs text-gray-500 font-medium capitalize">{p.value}</span>
        </div>
      ))}
    </div>
  )
}

export default function EngagementChart() {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 flex flex-col gap-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-semibold text-gray-800">Reach &amp; Impressions</h3>
          <p className="text-xs text-gray-400 mt-0.5">Monthly trend — Jan to Dec 2024</p>
        </div>
      </div>

      {/* Chart */}
      <ResponsiveContainer width="100%" height={260}>
        <LineChart
          data={monthlyEngagement}
          margin={{ top: 8, right: 12, left: 0, bottom: 0 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" vertical={false} />
          <XAxis
            dataKey="month"
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 11, fill: '#9ca3af', fontWeight: 500 }}
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 11, fill: '#9ca3af' }}
            tickFormatter={(v: number) =>
              v >= 1000 ? `${(v / 1000).toFixed(0)}k` : String(v)
            }
            width={40}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend content={<CustomLegend />} verticalAlign="top" />
          <Line
            type="monotone"
            dataKey="reach"
            stroke="#7C3AED"
            strokeWidth={2.5}
            dot={{ r: 4, fill: '#7C3AED', strokeWidth: 0 }}
            activeDot={{ r: 6, fill: '#7C3AED', strokeWidth: 2, stroke: '#fff' }}
          />
          <Line
            type="monotone"
            dataKey="impressions"
            stroke="#EC4899"
            strokeWidth={2.5}
            strokeDasharray="5 3"
            dot={{ r: 4, fill: '#EC4899', strokeWidth: 0 }}
            activeDot={{ r: 6, fill: '#EC4899', strokeWidth: 2, stroke: '#fff' }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
