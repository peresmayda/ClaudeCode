import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'
import { dailyImpressions } from '../data/mockData'

// Aggregate daily data into monthly for a cleaner bar chart
interface MonthlyData {
  month: string
  impressions: number
  peak: number
}

function aggregateToMonthly(): MonthlyData[] {
  const months = [
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
  ]
  const buckets: Record<number, number[]> = {}
  for (let i = 0; i < 12; i++) buckets[i] = []

  dailyImpressions.forEach(({ date, impressions }) => {
    const month = new Date(date).getMonth()
    buckets[month].push(impressions)
  })

  return months.map((month, i) => {
    const vals = buckets[i]
    const sum = vals.reduce((a, b) => a + b, 0)
    const peak = Math.max(...vals)
    return { month, impressions: Math.round(sum / vals.length), peak }
  })
}

const monthlyData = aggregateToMonthly()

interface TooltipProps {
  active?: boolean
  payload?: { value: number; name: string }[]
  label?: string
}

function CustomTooltip({ active, payload, label }: TooltipProps) {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white border border-gray-200 rounded-xl shadow-lg px-4 py-3">
        <p className="text-xs font-semibold text-gray-500 mb-1">{label} 2024</p>
        <p className="text-sm font-bold text-purple-700">
          {payload[0].value.toLocaleString()} avg impressions
        </p>
      </div>
    )
  }
  return null
}

export default function ImpressionsChart() {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 flex flex-col gap-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-semibold text-gray-800">Story Impressions</h3>
          <p className="text-xs text-gray-400 mt-0.5">Monthly average — Jan to Dec 2024</p>
        </div>
        <div className="flex items-center gap-2">
          <span
            className="inline-block w-3 h-3 rounded-sm"
            style={{ background: '#7C3AED' }}
          />
          <span className="text-xs text-gray-500 font-medium">Impressions</span>
        </div>
      </div>

      {/* Chart */}
      <ResponsiveContainer width="100%" height={240}>
        <BarChart
          data={monthlyData}
          margin={{ top: 4, right: 8, left: 0, bottom: 0 }}
          barSize={28}
        >
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="#f3f4f6"
            vertical={false}
          />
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
            width={36}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: '#f5f3ff', radius: 6 }} />
          <Bar
            dataKey="impressions"
            fill="#7C3AED"
            radius={[6, 6, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
