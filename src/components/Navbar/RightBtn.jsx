import React from "react";
import purpleArrow from "../../assets/purpleArrow.svg";

const RightBtn = () => {
  return (
    <div className="hidden sm:flex gap-4">
      <button className="font-semibold text-[16px] cursor-pointer">
        Carrers
      </button>
      <button className="font-semibold flex gap-1 text-[16px] border-[#FA611D] border-1 rounded-full px-4 py-1 hover:bg-[#FA611D] cursor-pointer transition-all transition-0.5 hover:text-white">
        Contact Us
        <img className="w-5" src={purpleArrow} alt="" />
      </button>
    </div>
  );
};

export default RightBtn;
