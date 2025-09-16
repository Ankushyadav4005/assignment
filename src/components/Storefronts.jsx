import React from "react"
import worldImg from "../assets/image_25.png"
import sideImg from "../assets/image_27.png"
import iconImg from "../assets/image_26.png"

export default function Storefronts() {
  const data = [
    { name: "India", spend: "$6.11k", growth: "+27.42%" },
    { name: "US", spend: "$4.22k", growth: "+12.00%" },
  ]

  return (
    <div className="relative">

      {/* Storefronts title outside the card */}
      <h2 className="absolute left-[144px] top-[361px] font-inter font-normal text-[20px] leading-[24px] text-black">
        Storefronts
      </h2>

      {/* Card */}
      <div className="relative w-[598px] h-[427px] bg-white border border-[#B1B1B1] shadow-[0px_4px_26.4px_rgba(0,0,0,0.05)] rounded-[15px] overflow-hidden mt-[12px]">

        {/* Upper half: text + icon */}
        <div className="absolute top-[25px] left-0 w-full flex justify-between items-center px-6 z-10">
          <span className="font-inter font-normal text-[14px] leading-[17px] text-[#2A2A2A]">
            Spend
          </span>
          <img src={iconImg} alt="Icon" className="w-[140px] h-[36px] object-contain" />
        </div>

        {/* Horizontal divider line */}
        <hr className="absolute top-[70px] left-0 w-full border border-[#BCBCBC] z-10" />

        {/* Background World Image */}
        <img
          src={worldImg}
          alt="World Map"
          className="absolute left-[-10px] top-[75px] w-full h-auto object-contain mix-blend-darken"
        />


        {/* Orange overlay rectangle */}
        <div className="absolute left-[30px] top-[80px] w-[484px] h-[262px] bg-[#F09800] mix-blend-color" />

        {/* Left bottom corner small image */}
        <img
          src={sideImg}
          alt="Decoration"
          className="absolute left-[23px] bottom-[12px] w-[34px] h-[70px] object-contain"
        />

        {/* Bottom right orange strip */}
        <div className="absolute right-[23px] bottom-[12px] w-[332px] h-[18px] bg-[#FF8800]" />

        {/* Left side text (strip ke left corner ke bahar) */}
        <span className="absolute left-[235px] bottom-[32px] font-inter font-normal text-[11px] leading-[13px] text-[rgba(42,42,42,0.74)]">
          $6.11k
        </span>

        {/* Right side text (strip ke right corner ke bahar) */}
        <span className="absolute right-[25px] bottom-[32px] font-inter font-normal text-[11px] leading-[13px] text-[rgba(42,42,42,0.74)]">
          +27.42%
        </span>


        {/* Lower half: table / graph */}
        <div className="absolute top-[150px] left-6 w-[580px] z-20">
          {/* Table / graph goes here */}
        </div>
      </div>
    </div>
  )
}
