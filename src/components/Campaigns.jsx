import React from "react"

export default function Campaigns() {
  const data = [
    {
      name: "Discovery (LOC)",
      location: "India",
      spend: "$6,109.89",
      spendGrowth: "+27.42%",
      installs: "$44",
      installsGrowth: "+27.42%",
      conversion: "0.00%",
      convGrowth: "0%",
    },
    {
      name: "Competitor (LOC)",
      location: "India",
      spend: "$6,109.89",
      spendGrowth: "+27.42%",
      installs: "$121",
      installsGrowth: "+27.42%",
      conversion: "0.00%",
      convGrowth: "0%",
    },
    {
      name: "Today tab (LOC)",
      location: "India",
      spend: "$6,109.89",
      spendGrowth: "+27.42%",
      installs: "$44",
      installsGrowth: "+27.42%",
      conversion: "0.00%",
      convGrowth: "0%",
    },
    {
      name: "Branding (LOC)",
      location: "India",
      spend: "$6,109.89",
      spendGrowth: "+27.42%",
      installs: "$44",
      installsGrowth: "+27.42%",
      conversion: "0.00%",
      convGrowth: "0%",
    },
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
            {/* Name + location */}
            <td className="py-3">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                <div>
                  <div className="font-medium text-gray-800">{row.name}</div>
                  <div className="text-xs text-gray-500">{row.location}</div>
                </div>
              </div>
            </td>

            {/* Spend */}
            <td className="py-3">
              <div className="bg-orange-100 px-2 py-1 rounded">
                <div className="text-orange-600 font-semibold">{row.spend}</div>
                <div className="text-xs text-orange-600">{row.spendGrowth}</div>
              </div>
            </td>

            {/* Installs */}
            <td className="py-3">
              <div className="bg-gray-100 px-2 py-1 rounded">
                <div className="text-gray-800 font-semibold">{row.installs}</div>
                <div className="text-xs text-gray-500">{row.installsGrowth}</div>
              </div>
            </td>

            {/* Conversion */}
            <td className="py-3">
              <div className="bg-gray-100 px-2 py-1 rounded">
                <div className="text-gray-800 font-semibold">{row.conversion}</div>
                <div className="text-xs text-gray-500">{row.convGrowth}</div>
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
