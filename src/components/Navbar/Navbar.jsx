import React from "react";
import Logo from "./Logo";
import RightBtn from "./RightBtn";
import LeftLink from "./LeftLink";

const Navbar = () => {
  return (
    <div className="border-b-2 border-gray-200 flex items-center justify-between p-3">
      <LeftLink/>
      <Logo />
      <RightBtn />
    </div>
  );
};

export default Navbar;
