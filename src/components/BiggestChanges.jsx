import React, { useState } from "react"
import BiggestChangesTable from "./BiggestChangesTable"

export default function BiggestChanges() {
  const [activeTab, setActiveTab] = useState("Campaigns")

  const tabs = ["Campaigns", "Ad Groups", "Keywords", "Ads"]

  return (
    <div className="w-[598px] h-[427px] bg-white border border-[#B1B1B1] 
      shadow-[0px_4px_26.4px_rgba(0,0,0,0.05)] rounded-[15px] p-4 flex flex-col">
      
      {/* Tabs */}
      <div className="flex gap-6 border-b border-gray-200 mb-4">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`pb-2 text-sm font-medium ${
              activeTab === tab
                ? "text-black border-b-2 border-orange-500"
                : "text-gray-500"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="flex-1 overflow-auto">
        <BiggestChangesTable tab={activeTab} />
      </div>
    </div>
  )
}
