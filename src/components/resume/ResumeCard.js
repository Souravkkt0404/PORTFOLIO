import React from "react";
import { trackPointer } from "../../utils/spotlight";

const ResumeCard = ({ title, subTitle, result, percentage, des, image }) => {
  return (
    <article
      className="bento-card glass spotlight flex h-full w-full flex-col overflow-hidden p-3"
      onMouseMove={trackPointer}
    >
      {image && (
        <img
          src={image}
          alt={title}
          loading="lazy"
          className="h-52 w-full rounded-[1.25rem] object-cover"
        />
      )}
      <div className="flex flex-1 flex-col items-start gap-3 p-4">
        <div className="flex flex-wrap gap-2">
          {result && <span className="eyebrow">Result · {result}</span>}
          {percentage && <span className="eyebrow">Percentage · {percentage}</span>}
        </div>
        <h3 className="text-xl md:text-2xl font-extrabold tracking-tight text-ink">
          {title}
        </h3>
        {subTitle && <p className="text-sm font-bold text-lightText">{subTitle}</p>}
        {des && <p className="text-sm leading-7 text-muted">{des}</p>}
      </div>
    </article>
  );
};

export default ResumeCard;
