import React from "react"

export default function BiggestChangesTable({ tab }) {
  // Dummy Data (replace with Redux/props later)
  const data = [
    { name: "Discovery (LOC)", location: "India", spend: 6109.89, growth: "+27.42%" },
    { name: "Competitor (LOC)", location: "India", spend: 6109.89, growth: "+27.42%" },
    { name: "Today tab (LOC)", location: "India", spend: 6109.89, growth: "+27.42%" },
    { name: "Branding (LOC)", location: "India", spend: 6109.89, growth: "+27.42%" },
  ]

  const maxSpend = Math.max(...data.map((d) => d.spend))

  return (
    <table className="w-full text-sm">
      <thead>
        <tr className="text-left text-gray-600 text-xs">
          <th className="pb-2">Spend ▼</th>
          <th></th>
          <th className="text-right">Value</th>
        </tr>
      </thead>
      <tbody>
        {data.map((row, idx) => (
          <tr key={idx} className="border-t border-gray-200 h-[60px]">
            {/* Left: Name + Location */}
            <td className="pl-2 pr-4">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                <div>
                  <div className="font-medium text-gray-900">{row.name}</div>
                  <div className="text-xs text-gray-500">{row.location}</div>
                </div>
              </div>
            </td>

            {/* Middle: Horizontal bar */}
            <td className="w-[200px]">
              <div className="relative w-full h-3 bg-gray-100 rounded">
                <div
                  className={`h-3 rounded ${idx === 2 ? "bg-yellow-400" : "bg-[#FF8800]"}`}
                  style={{ width: `${(row.spend / maxSpend) * 100}%` }}
                />
              </div>
            </td>

            {/* Right: Spend + Growth */}
            <td className="text-right pr-2">
              <div className="text-gray-800 font-medium">
                ${row.spend.toLocaleString()}
              </div>
              <div className="text-xs text-gray-500">{row.growth}</div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
