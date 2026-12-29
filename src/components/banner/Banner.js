import React from "react";
import LeftBanner from "./LeftBanner";
import RightBanner from "./RightBanner";
import TechMarquee from "./TechMarquee";

const Banner = () => {
  return (
    <section id="home" className="w-full font-titleFont">
      <div className="hero-section">
        <LeftBanner />
        <RightBanner />
      </div>
      <TechMarquee />
    </section>
  );
};

export default Banner;
