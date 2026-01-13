import React from "react";
import stars from "../../assets/17.png";
import Mid from "./Mid";
import Right from "./Right";
import Left from "./Left";
import batch from "../../assets/18.png";

const Footer = () => {
  return (
    <div className="text-center border-[#0002] border-2 rounded-3xl p-4 ">
      <p className="uppercase text-xs font-semibold text-[#9015EC] my-4">
        Open the door to forging your brand's story
      </p>
      <div className="relative mb-4 text-[20px] sm:text-[25px] md:text-[35px]">
        <img className="w-10 inline absolute top-0 z-[-1]" src={stars} alt="" />
        Embark on a <span className="text-[#0004]"> Transformative </span>{" "}
        <br /> Journey <br /> <span className="text-[#FA611D]"> Shaping </span>{" "}
        <span className="text-white relative px-4 py-1">
          {" "}
          Your Brand's Destiny{" "}
          <div className="absolute top-0 left-0 w-full h-full bg-amber-300 rotate-2 rounded-full  z-[-1] "></div>{" "}
        </span>{" "}
        <br /> Through Our <br /> Desicated{" "}
        <span className="text-[#9015EC]"> Partnership</span>
        <img
          className="absolute w-30 right-40 bottom-10 hidden md:flex"
          src={batch}
          alt=""
        />
      </div>
      <p className="text-xs px-4 border-b-2 border-[#0002] pb-4 mx-10">
        Join us on a transforming journey to shape your brand's destiny through
        our dedicated partnership, crafting a narrative that resonates.
      </p>
      <div className="copyright mx-4 flex justify-between items-cneter">
        <div className="hidden md:block">
          <Left />
        </div>
        <div>
          <Mid />
        </div>
        <div>
          <Right />
        </div>
      </div>
    </div>
  );
};

export default Footer;
