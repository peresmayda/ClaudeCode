import { TrendingDown, TrendingUp } from 'lucide-react'

interface StoryKPICardProps {
  label: string
  value: string
  change: string
  positive: boolean
  bg: string
}

export default function StoryKPICard({ label, value, change, positive, bg }: StoryKPICardProps) {
  return (
    <div
      className="rounded-2xl p-5 flex flex-col gap-3 flex-1 min-w-0 shadow-md"
      style={{ background: bg }}
    >
      {/* Metric value */}
      <span className="text-2xl font-extrabold text-white leading-none tracking-tight">
        {value}
      </span>

      {/* Label */}
      <span className="text-sm font-medium text-white/80">{label}</span>

      {/* Trend badge */}
      <div
        className="inline-flex items-center gap-1.5 self-start px-2.5 py-1 rounded-full text-xs font-bold"
        style={{
          background: positive ? 'rgba(255,255,255,0.25)' : 'rgba(0,0,0,0.18)',
          color: 'white',
        }}
      >
        {positive ? (
          <TrendingUp size={12} strokeWidth={2.5} />
        ) : (
          <TrendingDown size={12} strokeWidth={2.5} />
        )}
        {change}
      </div>
    </div>
  )
}
