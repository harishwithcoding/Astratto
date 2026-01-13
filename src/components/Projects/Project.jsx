import React from "react";
import blackArrow from "../../assets/blackArrow.svg";

const Project = (props) => {
  return (
    <div>
      <div
        style={{
          borderRadius: "50px",
          backgroundImage: `url(${props.img})`,
          height: "40vh",
          backgroundPosition: "center",
          backgroundSize: "cover",
        }}
        className="img relative w-full h-[200px] hover:scale-98 transition-all transition-0.3"
      >
        {/* <img className="rounded-4xl" src={fst} alt="" /> */}
        <h2 className=" absolute right-3 top-3">
          {" "}
          <img
            className="bg-white w-16 p-3 rounded-full hover:rotate-45 transition-all transition-0.3 hover:scale-90 cursor-pointer"
            src={blackArrow}
            alt=""
          />{" "}
        </h2>
        <p className="absolute bottom-4 left-4 bg-white rounded-full px-3 py-2 font-semibold hover:scale-110 transition-all transition-0.3">
          {props.imgText}
        </p>
      </div>
      <h2 className="text-[#9015EC] text-3xl my-2">{props.h2}</h2>
      <p>{props.p}</p>
    </div>
  );
};

export default Project;
