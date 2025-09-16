import React from "react"

export default function TopListTable({ activeTab }) {
  // Dummy data (you can change per tab later)
  const data = [
    { name: `${activeTab} Item 1`, value1: "$500", value2: "120", value3: "0.00%" },
    { name: `${activeTab} Item 2`, value1: "$800", value2: "90", value3: "0.00%" },
    { name: `${activeTab} Item 3`, value1: "$300", value2: "45", value3: "0.00%" },
  ]

  return (
    <table className="w-full text-sm">
      <thead>
        <tr className="text-left text-gray-600">
          <th className="pb-2">Name</th>
          <th className="pb-2">Spend</th>
          <th className="pb-2">Installs</th>
          <th className="pb-2">Conversion</th>
        </tr>
      </thead>
      <tbody>
        {data.map((row, idx) => (
          <tr key={idx} className="border-t border-gray-200 hover:bg-gray-50 transition">
            <td className="py-3 text-gray-800 font-medium">{row.name}</td>
            <td className="py-3 text-gray-700">{row.value1}</td>
            <td className="py-3 text-gray-700">{row.value2}</td>
            <td className="py-3 text-gray-700">{row.value3}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
