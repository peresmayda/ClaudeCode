import {
  LayoutDashboard,
  BookImage,
  FileImage,
  Film,
  Users,
  Settings,
} from 'lucide-react'
import { useState } from 'react'

const navItems = [
  { icon: LayoutDashboard, label: 'Overview', active: true },
  { icon: BookImage, label: 'Stories', active: false },
  { icon: FileImage, label: 'Posts', active: false },
  { icon: Film, label: 'Reels', active: false },
  { icon: Users, label: 'Audience', active: false },
]

export default function Sidebar() {
  const [activeItem, setActiveItem] = useState('Overview')

  return (
    <aside className="w-56 min-h-screen bg-white border-r border-gray-200 flex flex-col py-6 shrink-0">
      {/* Nav items */}
      <nav className="flex-1 px-3 space-y-1">
        {navItems.map(({ icon: Icon, label }) => {
          const isActive = activeItem === label
          return (
            <button
              key={label}
              onClick={() => setActiveItem(label)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                isActive
                  ? 'bg-purple-50 text-purple-700'
                  : 'text-gray-500 hover:bg-gray-50 hover:text-gray-700'
              }`}
            >
              <Icon
                size={18}
                className={isActive ? 'text-purple-600' : 'text-gray-400'}
                strokeWidth={isActive ? 2.2 : 1.8}
              />
              {label}
              {isActive && (
                <span
                  className="ml-auto w-1.5 h-1.5 rounded-full bg-purple-600"
                  aria-hidden="true"
                />
              )}
            </button>
          )
        })}
      </nav>

      {/* Settings at bottom */}
      <div className="px-3 border-t border-gray-100 pt-4">
        <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-gray-500 hover:bg-gray-50 hover:text-gray-700 transition-all">
          <Settings size={18} className="text-gray-400" strokeWidth={1.8} />
          Settings
        </button>
      </div>
    </aside>
  )
}
