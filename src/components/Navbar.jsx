import React from "react"

export default function Navbar() {
    return (
        <header className="flex justify-between items-center mb-6">
            <div>
                <h1 className="font-inter font-semibold text-[32px] leading-[39px] text-black">
                    Overview dashboard
                </h1>

                <p className="mt-2 font-inter font-normal text-[15px] leading-[18px] text-[#7B7B7B]">
                    A consolidated view of your app efficiency by storefronts and key metrics.
                </p>


            </div>
            <div className="flex items-center gap-3">
                <select className="border rounded px-3 py-1 text-sm">
                    <option>Last 7 Days</option>
                    <option>Last 30 Days</option>
                </select>

                {/* ✅ Normal Tailwind button instead of shadcn/ui */}
                <button className="px-4 py-2 border rounded text-sm text-gray-700 hover:bg-gray-100">
                    PDF
                </button>
            </div>
        </header>
    )
}
