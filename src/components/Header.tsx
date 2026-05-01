import { ChevronDown, Calendar, Instagram } from 'lucide-react'

export default function Header() {
  return (
    <header className="flex items-center justify-between px-6 py-3 bg-white border-b border-gray-200 sticky top-0 z-10">
      {/* Left: brand + profile */}
      <div className="flex items-center gap-3">
        {/* Instagram gradient icon */}
        <div
          className="w-8 h-8 rounded-lg flex items-center justify-center"
          style={{
            background:
              'linear-gradient(135deg, #F97316 0%, #E11D48 40%, #7C3AED 100%)',
          }}
        >
          <Instagram size={18} color="white" strokeWidth={2} />
        </div>
        <div className="flex flex-col leading-tight">
          <span className="text-[11px] text-gray-400 font-medium tracking-wide uppercase">
            Instagram
          </span>
          <span className="text-sm font-bold text-gray-800">SOY FIRA</span>
        </div>
      </div>

      {/* Right: controls */}
      <div className="flex items-center gap-3">
        {/* Account dropdown */}
        <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-gray-200 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
          <span className="font-medium">@soyfira</span>
          <ChevronDown size={14} className="text-gray-400" />
        </button>

        {/* Date range picker */}
        <button
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-gray-200 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
          style={{ minWidth: 230 }}
        >
          <Calendar size={14} className="text-purple-600" />
          <span className="font-medium">Jan 1, 2024</span>
          <span className="text-gray-400 mx-1">–</span>
          <span className="font-medium">Dec 31, 2024</span>
          <ChevronDown size={14} className="text-gray-400 ml-auto" />
        </button>
      </div>
    </header>
  )
}
