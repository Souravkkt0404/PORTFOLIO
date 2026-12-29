import React from "react";
import Reveal from "./Reveal";

const Title = ({ title, des }) => {
  return (
    <Reveal className="flex flex-col gap-5 font-titleFont mb-14">
      <h3 className="eyebrow">{title}</h3>
      <h2 className="section-heading">{des}</h2>
    </Reveal>
  );
};

export default Title;
