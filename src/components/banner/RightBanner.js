import React from "react";
import { banner } from "../../assets/index";
import { PERSONAL_INFO } from "../../utils/constants";

const RightBanner = () => {
  return (
    <div className="w-full lgl:w-[42%] flex justify-center items-center relative">
      <div className="hero-portrait-wrap">
        <img
          className="hero-portrait"
          src={banner}
          alt={`${PERSONAL_INFO.name} at work`}
        />
        <div className="hero-status">
          <span className="hero-status-dot" />
          Open to meaningful projects
        </div>
      </div>
    </div>
  );
};

export default RightBanner;