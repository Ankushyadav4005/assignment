import React from "react"
import rightImg from "../assets/image_28.png"
import graphImg from "../assets/image_29.png"
import infoImg from "../assets/infoImg.png"

export default function TrendsChart() {
  return (
    <div className="relative w-[598px] h-[427px] bg-white border border-[#B1B1B1] shadow-[0px_4px_26.4px_rgba(0,0,0,0.05)] rounded-[15px] overflow-hidden">

      {/* --- Top Bar --- */}
      <span className="absolute left-[20px] top-[10px] font-inter font-normal text-[40px] leading-[48px] text-[#2A2A2A]">
        +
      </span>

      <div className="absolute left-[80px] top-[32px] w-[14px] h-[14px] bg-[#FF8800] rounded-[2px]" />

      <span className="absolute left-[105px] top-[30px] font-inter font-normal text-[14px] leading-[17px] text-[#2A2A2A]">
        Spend
      </span>

      <img
        src={rightImg}
        alt="right"
        className="absolute right-[20px] top-[20px] w-[175px] h-[35px] object-contain"
      />

      {/* --- Graph section --- */}
      <div className="absolute top-[100px] left-[20px] flex gap-4">
        <div className="flex flex-col justify-between text-[11px] leading-[13px] text-[#2A2A2A] opacity-70 h-[200px]">
          <span>27.42%</span>
          <span>22.12%</span>
          <span>18.50%</span>
          <span>15.00%</span>
          <span>10.00%</span>
        </div>

        <img
          src={graphImg}
          alt="graph"
          className="w-[480px] h-[200px] object-contain"
        />
      </div>

      <hr className="absolute bottom-[70px] left-0 w-full border border-[#BCBCBC]" />

      <div className="absolute bottom-[20px] left-[25px] flex items-center gap-2">
        <div className="w-[14px] h-[14px] bg-[#FF8800]" />
        <span className="font-inter font-normal text-[14px] leading-[17px] text-[#2A2A2A]">
          India
        </span>
      </div>

      <img
        src={infoImg}
        alt="info"
        className="absolute right-[25px] bottom-[20px] w-[16px] h-[16px] object-contain"
      />
    </div>
  )
}
