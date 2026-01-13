import React from "react";
import ServiceCard from "./ServiceCard";
import whiteArrow from "../../assets/whiteArrow.svg";
import purpleArrow from "../../assets/purpleArrow.svg";
import bot from "../../assets/7.png";
import eye from "../../assets/8.png";
import fish from "../../assets/9.png";
import AboutCard from "./AboutCard";

const Services = () => {
  return (
    <div>
      <div className="flex justify-between items-center ">
        <p className="text-3xl font-semibold pb-10">Our Services</p>
        <p className=" w-[30%] pb-10 leading-[1.2] hidden lg:block text-[14px]">
          Discover a wide range of opportunities through a comprehensive range
          of qualified services.
        </p>
      </div>
      <div className="flex flex-col md:flex-row flex-wrap  gap-4">
        <ServiceCard
          title="Motion Graphics"
          arrow={whiteArrow}
          p="Bring your ideas to life through dynamic visuals and engaging animations"
          img={bot}
          radius="px"
          arrowBgClr="#9015ec"
          bgClr="white"
          txtClr="black"
          border="#9015ec"
          borderBtmRadius="20px"
        />
        <ServiceCard
          title="2D/3D
          Animations"
          arrow={purpleArrow}
          p="Turn imagination into reality with our stunning 2D/3D animations."
          img={eye}
          radius="px"
          arrowBgClr="white"
          bgClr="#9015ec"
          txtClr="white"
          border="white"
          borderBtmRadius="200px"
        />
        <ServiceCard
          title="Visual
Identity"
          arrow={whiteArrow}
          p="Shape a unique brand persona through our comprehensive solutions."
          img={fish}
          radius="px"
          arrowBgClr="#9015ec"
          bgClr="white"
          txtClr="black"
          border="#9015ec"
          borderBtmRadius="20px"
        />
      </div>
      <div className="about text-center border-2 border-[#9015ec] mt-4 rounded-2xl md:border-none">
        <AboutCard />
      </div>
    </div>
  );
};

export default Services;
