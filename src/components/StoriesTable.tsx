import { ChevronLeft, ChevronRight } from 'lucide-react'
import { storiesTableData } from '../data/mockData'

export default function StoriesTable() {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-100 bg-gray-50/60">
              <th className="text-left px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider w-8">#</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Story date</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Story URL</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Story picture</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Story type</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Story reach</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Story impressions</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Stories replies ▾</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Story exits</th>
            </tr>
          </thead>
          <tbody>
            {storiesTableData.map((row) => (
              <tr key={row.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                <td className="px-4 py-4 text-gray-400 text-xs font-medium">{row.id}.</td>
                <td className="px-4 py-4 text-gray-600 font-medium whitespace-nowrap">{row.date}</td>
                <td className="px-4 py-4">
                  <a href="#" className="text-purple-600 hover:text-purple-800 underline text-xs truncate block max-w-[120px]">
                    instagram.com/stories/...
                  </a>
                </td>
                <td className="px-4 py-4">
                  <div className="w-14 h-20 rounded-lg bg-gradient-to-br from-purple-100 to-pink-100 flex items-center justify-center">
                    {row.type === 'IMAGE' ? (
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="1.5">
                        <rect x="3" y="3" width="18" height="18" rx="2" />
                        <circle cx="8.5" cy="8.5" r="1.5" />
                        <polyline points="21,15 16,10 5,21" />
                      </svg>
                    ) : (
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="1.5">
                        <polygon points="5,3 19,12 5,21" />
                      </svg>
                    )}
                  </div>
                </td>
                <td className="px-4 py-4">
                  <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold ${row.type === 'VIDEO' ? 'bg-purple-100 text-purple-700' : 'bg-pink-100 text-pink-700'}`}>
                    {row.type}
                  </span>
                </td>
                <td className="px-4 py-4">
                  <div className="bg-purple-50 rounded-lg px-3 py-2 text-center">
                    <span className="text-purple-700 font-semibold text-sm">{row.reach.toLocaleString()}</span>
                  </div>
                </td>
                <td className="px-4 py-4">
                  <div className="bg-purple-50 rounded-lg px-3 py-2 text-center">
                    <span className="text-purple-700 font-semibold text-sm">{row.impressions.toLocaleString()}</span>
                  </div>
                </td>
                <td className="px-4 py-4">
                  <div className="bg-pink-500 rounded-lg px-3 py-2 text-center">
                    <span className="text-white font-bold italic text-sm">{row.replies}</span>
                  </div>
                </td>
                <td className="px-4 py-4">
                  <div className="bg-orange-100 rounded-lg px-3 py-2 text-center">
                    <span className="text-orange-700 font-semibold text-sm">{row.exits}</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex items-center justify-end gap-2 px-4 py-3 border-t border-gray-100">
        <span className="text-xs text-gray-500 mr-2">1 - 100 / 1236</span>
        <button className="p-1.5 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors text-gray-400">
          <ChevronLeft size={14} />
        </button>
        <button className="p-1.5 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors text-gray-400">
          <ChevronRight size={14} />
        </button>
      </div>
    </div>
  )
}
