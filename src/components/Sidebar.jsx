import React from 'react'
import { FiHome, FiGrid, FiSearch, FiSettings } from 'react-icons/fi'

export default function Sidebar() {
  const items = [FiHome, FiGrid, FiSearch, FiSettings]

  return (
    <aside className="absolute w-[60px] h-[849px] left-[-4px] top-[-10px] bg-[#FF5900] flex flex-col items-center py-6">
      {/* Circle placeholder */}
      <div className="w-10 h-10 rounded-full bg-white mb-6" />

      {/* Navigation Icons */}
      <nav className="flex-1 space-y-6">
        {items.map((Icon, idx) => (
          <div key={idx} className="w-10 h-10 flex items-center justify-center">
            <Icon className="text-white" size={18} />
          </div>
        ))}
      </nav>

      {/* Footer Text */}
      <div className="mb-4 text-white">v1.0</div>
    </aside>
  )
}
