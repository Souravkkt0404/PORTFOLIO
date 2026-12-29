import React from "react";
import { skillset } from "../../constants";

// Grouped entries (commas, pipes, brackets) are too long for a ticker.
const tools = skillset.filter(({ name }) => !/[,(|]/.test(name));

const Track = ({ hidden }) => (
  <ul className="marquee-track" aria-hidden={hidden || undefined}>
    {tools.map(({ name, icon }) => (
      <li
        key={name}
        className="flex items-center gap-2.5 whitespace-nowrap text-sm font-bold text-muted"
      >
        <span className="skill-icon text-xl" aria-hidden="true">
          {icon}
        </span>
        {name}
      </li>
    ))}
  </ul>
);

const TechMarquee = () => (
  <div className="marquee">
    <Track />
    <Track hidden />
  </div>
);

export default TechMarquee;
