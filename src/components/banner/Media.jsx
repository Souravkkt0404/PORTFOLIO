import React from "react";
import { mediaLinks } from "../../constants";

const Media = () => (
  <div className="flex flex-col xl:flex-col gap-6 lgl:gap-0 justify-evenly">
    <div>
      <h2>Find me online</h2>
      <div className="flex gap-3 mb-4">
        {mediaLinks?.map((links, index) => (
          <a
            key={index}
            href={links?.href}
            target={links?.href?.includes("mailto") ? undefined : "_blank"}
            rel={links?.href?.includes("mailto") ? undefined : "noopener noreferrer"}
            className="bannerIcon"
            title={links?.title}
          >
            {links?.icon}
          </a>
        ))}
      </div>
    </div>
  </div>
);

export default Media;
