import React from "react";

const LeftLink = () => {
  return (
    <div className="hidden md:flex gap-4 ">
      <li className="list-none">
        <a className="text-[16px] font-semibold hover:border-b-2 " href="#">
          Services
        </a>
      </li>
      <li className="list-none">
        <a className="text-[16px] font-semibold hover:border-b-2 " href="#">
          Work
        </a>
      </li>
      <li className="list-none">
        <a className="text-[16px] font-semibold hover:border-b-2 " href="#">
          About
        </a>
      </li>
    </div>
  );
};

export default LeftLink;
