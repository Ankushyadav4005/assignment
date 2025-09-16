import React from "react"

export default function SummaryCard({ title, value }) {
  return (
    <div className="bg-white border border-gray-300 rounded-lg shadow p-4">
      <p className="text-sm text-gray-500">{title}</p>
      <h3 className="text-lg font-semibold">{value}</h3>
    </div>
  )
}
