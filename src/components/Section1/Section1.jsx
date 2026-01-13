import React from "react";
import ballon from "../../assets/1.png";
import house from "../../assets/2.png";
import orangeLogo from "../../assets/3.png";
import orangeSnake from "../../assets/4.png";
import yellowSnake from "../../assets/6.png";
import createMagic from "../../assets/5.png";

const Section1 = () => {
  return (
    <div className="w-[100%] m-auto  text-center relative px-5">
      <img
        className="hidden md:block absolute  max-w-[250px] z-[-1] -rotate-6 "
        src={ballon}
        alt=""
      />
      <img
        className="hidden md:block  absolute right-[4%] top-[50%] max-w-[250px] z-[-1] rotate-6"
        src={house}
        alt=""
      />
      <div className="w-[75%] m-auto py-9">
        <p className=" text-[16px] text-[#0009] font-semibold">
          Igniting the Spark of Inspiration
        </p>
      </div>
      <div>
        <h1 className="text-4xl sm:text-6xl md:text-7xl leading-[1.2] lg:w-[55%] w-[70%] m-auto">
          Unleash Your <br /> Brand
          <img className="inline w-10 md:w-14" src={orangeLogo} alt="" />
          with Our{" "}
          <span className="relative px-4 text-[#9015EC]">
            Magico{" "}
            <div className="absolute w-full h-full top-0 left-0  bg-[#FDF588] z-[-1] rotate-3 rounded-full"></div>{" "}
          </span>{" "}
          Design
        </h1>
      </div>
      <div className="imgs relative">
        <img
          className="absolute -top-[400%] -left-40 w-[300px] lg:left-[30%] lg:-top-[150%]"
          src={yellowSnake}
          alt=""
        />
        <img
          className=" absolute bottom-15 right-[0%] w-[300px] -rotate-10 lg:left-[0] lg:top-[-300%]"
          src={orangeSnake}
          alt=""
        />
        <div className="mt-20 -rotate-10 relative w-fit left-[20%]">
          <a
            className="border-1 border-[#FA611D] rounded-full px-3 py-1 hover:bg-[#FA611D] transition-all transition-0.3 hover:text-white"
            href="#"
          >
            Create Magic
          </a>
          <img className="w-12 inline" src={createMagic} alt="" />
        </div>
      </div>
      <div className="para absolute right-4 text-right my-5 lg:top-0">
        <p className="bg-[#9015EC] text-white rounded-full px-4 py-1 mb-2">
          Via della Creativita. 23
        </p>
        <p className="bg-[#9015EC] text-white rounded-full px-4 py-1 w-fit absolute right-0">
          20121 Mitano
        </p>
      </div>
    </div>
  );
};

export default Section1;
