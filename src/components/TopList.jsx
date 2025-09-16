import React, { useState } from "react"
import TopListTable from "./TopListTable"
import Campaigns from "./Campaigns"

export default function TopList() {
  const tabs = ["Campaigns", "Ad Groups", "Keywords", "Ads"]
  const [activeTab, setActiveTab] = useState("Campaigns")

  return (
    <div className="w-[598px] h-[427px] bg-white border border-[#B1B1B1] shadow-[0px_4px_26.4px_rgba(0,0,0,0.05)] rounded-[15px] p-4">
      {/* Tabs */}
      <div className="flex border-b border-gray-200 mb-4">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 text-sm font-medium ${
              activeTab === tab
                ? "text-black border-b-2 border-orange-500"
                : "text-gray-500"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === "Campaigns" && <Campaigns />}
      {activeTab !== "Campaigns" && (
        <TopListTable activeTab={activeTab} />
      )}
    </div>
  )
}
