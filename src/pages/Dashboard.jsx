import Sidebar from "../components/Sidebar"
import Navbar from "../components/Navbar"
import SummaryCard from "../components/SummaryCard"
import Storefronts from "../components/Storefronts"
import TrendsChart from "../components/TrendsChart"
import TopList from "../components/TopList"
import BiggestChanges from "../components/BiggestChanges"

export default function Dashboard() {
  const summaryData = [
    { title: "Conversions", value: "0.00%" },
    { title: "ROAS", value: "$6,109.89" },
    { title: "Spend", value: "$2,101" },
    { title: "Revenue", value: "$2.91" },
    { title: "Clicks", value: "0" },
    { title: "Cost", value: "$0.00" },
    { title: "CTR", value: "0%" },
    { title: "Growth", value: "+27.42%" },
  ]

  return (
    <div className="flex">
      <Sidebar />
      <main className="ml-[60px] flex-1 bg-[#f9f9f9] p-6">
        <Navbar />

        {/* Summary Cards Horizontal Row */}
        <section className="mb-8">
          <div className="flex gap-2 overflow-x-auto pb-2">
            {summaryData.map((item, index) => (
              <div key={index} className="flex-shrink-0 w-[150px]">
                <SummaryCard title={item.title} value={item.value} />
              </div>
            ))}
          </div>
        </section>

        {/* Storefronts + Trends Section */}
        <section className="mb-8 mt-16">
          <div className="flex gap-4">

            {/* Storefronts */}
            <div className="flex-1">
              <h2 className="font-inter font-normal text-[20px] leading-[24px] text-black mb-2">
                Storefronts
              </h2>
              <div className="h-[427px]">
                <Storefronts />
              </div>
            </div>

            {/* Trends */}
            <div className="flex-1">
              <h2 className="font-inter font-normal text-[20px] leading-[24px] text-black mb-2">
                Trends
              </h2>
              <div className="h-[427px]">
                <TrendsChart />
              </div>
            </div>

          </div>
        </section>

        {/* Top List + Biggest Changes Section with Headings */}
        <section className="mb-8">
          <div className="flex gap-4">

            {/* Top List */}
            <div className="flex-1">
              <h2 className="font-inter font-normal text-[20px] leading-[24px] text-black mb-2">
                Top List
              </h2>
              <TopList />
            </div>

            {/* Biggest Changes */}
            <div className="flex-1">
              <h2 className="font-inter font-normal text-[20px] leading-[24px] text-black mb-2">
                Biggest Changes
              </h2>
              <BiggestChanges />
            </div>

          </div>
        </section>
      </main>
    </div>
  )
}
