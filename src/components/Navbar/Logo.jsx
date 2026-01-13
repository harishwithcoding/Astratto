import React from "react";
import logo from "../../assets/logo.png";

const Logo = () => {
  return (
    <div className=" flex items-center gap-3">
      <img className="w-10 h-10" src={logo} alt="" />
      <h2 className="text-2xl font-bold">Astratto</h2>
    </div>
  );
};

export default Logo;
