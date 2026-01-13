import reload from "../../assets/10.png";
import star from "../../assets/11.png";
import blueLine from "../../assets/12.png";
import logo from "../../assets/logo.png";

const AboutCard = () => {
  return (
    <div className=" relative pb-10  ">
      <p className="uppercase text-[16px] pt-4 font-semibold text-[#0009] md:py-8">
        - About astratto
      </p>
      <div className="px-10 text-[12px] sm:text-[20px] md:text-[26px] leading-[1.6] lg:text-[33px]">
        <img className="w-8 inline" src={reload} alt="" />
        Our <span className="text-[#0007]">visionary</span>{" "}
        <span className="text-[#FA611D]"> artisans </span>
        collaborate <br /> seamlessly to craft{" "}
        <img className="w-8 inline" src={logo} alt="" /> inspiring{" "}
        <span className="text-[#0007]"> experiences </span>, <br />
        <span className="text-[#FA611D]"> leaving </span> lasting{" "}
        <span className="text-[#0007]"> imprints </span> on{" "}
        <span className="text-[#9015EC]">
          {" "}
          brands <br />{" "}
        </span>{" "}
        and spaces.
        <img className="w-8 inline" src={star} alt="" />
      </div>
      <img
        className="max-w-[250px] pl-10 rotate-10 left-[0] sm:left-[20%] bottom-3 absolute "
        src={blueLine}
        alt=""
      />
    </div>
  );
};

export default AboutCard;
