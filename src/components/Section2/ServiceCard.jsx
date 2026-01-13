import React from "react";

const ServiceCard = (props) => {
  return (
    <div
      style={{
        backgroundColor: `${props.bgClr}`,
        color: `${props.txtClr}`,
        borderBottomLeftRadius: `${props.borderBtmRadius}`,
      }}
      className="border-[#9015ec] border-2 rounded-2xl overflow-hidden p-2 md:w-[32%] m-auto hover:scale-102 transition-all transition-0.5 "
    >
      <div
        style={{
          borderColor: `${props.border}`,
        }}
        className="top flex justify-between items-center border-b-2 border-[#9015ec] pb-6"
      >
        <p className="text-3xl w-[30%]">{props.title}</p>
        <img
          className=" cursor-pointer w-15 h-15 rounded-full p-3 hover:rotate-45 transition-all transition-0.3 hover:scale-90"
          src={props.arrow}
          alt=""
          style={{
            backgroundColor: `${props.arrowBgClr}`,
          }}
        />
      </div>
      <div className="mid py-4">
        <p>{props.p}</p>
      </div>
      <div className="img">
        <img
          style={{
            borderBottomLeftRadius: `${props.borderBtmRadius}`,
          }}
          className="rounded-2xl hover:scale-102 transition-all transition-0.3"
          src={props.img}
          alt=""
        />
      </div>
    </div>
  );
};

export default ServiceCard;
