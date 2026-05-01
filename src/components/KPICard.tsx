import { TrendingUp, TrendingDown } from 'lucide-react'

interface KPICardProps {
  label: string
  formatted: string
  change: string | null
  positive: boolean | null
}

export default function KPICard({ label, formatted, change, positive }: KPICardProps) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 flex flex-col gap-2 flex-1 min-w-0">
      <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
        {label}
      </span>
      <span className="text-2xl font-bold text-gray-900 tracking-tight">
        {formatted}
      </span>
      {change !== null && positive !== null && (
        <div
          className={`flex items-center gap-1 text-xs font-semibold ${
            positive ? 'text-emerald-600' : 'text-red-500'
          }`}
        >
          {positive ? (
            <TrendingUp size={13} strokeWidth={2.5} />
          ) : (
            <TrendingDown size={13} strokeWidth={2.5} />
          )}
          <span>{change} vs last period</span>
        </div>
      )}
    </div>
  )
}
