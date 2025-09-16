import React from 'react'
import { useSelector } from 'react-redux'
import { motion } from 'framer-motion'

export default function SummaryCards(){
  const summary = useSelector(s => s.dashboard.summary)

  return (
    <div className="grid grid-cols-4 gap-4">
      {summary.map((s, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.06 }}
          className="card p-4"
        >
          <div className="text-xs text-slate-400">{s.title}</div>
          <div className="mt-2 flex items-end justify-between">
            <div className="text-xl font-bold">{s.value}</div>
            <div className="text-sm text-green-500">{s.delta}</div>
          </div>
          <div className="text-xs text-slate-300 mt-1">{s.pct}</div>
        </motion.div>
      ))}
    </div>
  )
}
