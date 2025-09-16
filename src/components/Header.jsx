import React from 'react'
import { FiDownload, FiCalendar } from 'react-icons/fi'

export default function Header(){
  return (
    <header className="flex items-center justify-between">
      <div>
        <h1 className="text-2xl font-semibold">Overview dashboard</h1>
        <p className="text-sm text-slate-500">A consolidated view of your app efficiency by storefronts and key metrics.</p>
      </div>

      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 bg-white card px-3 py-2">
          <FiDownload/>
          <span className="text-sm">Pdf Name</span>
        </div>
        <div className="flex items-center gap-2 px-3 py-2 bg-white card">
          <FiCalendar/>
          <span className="text-sm">Jul 5 - Jul 11, 2025</span>
        </div>
      </div>
    </header>
  )
}
