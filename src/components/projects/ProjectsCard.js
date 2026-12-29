import React from "react";
import { FaArrowRight } from "react-icons/fa";
import Reveal from "../layouts/Reveal";
import { trackPointer } from "../../utils/spotlight";

const ProjectsCard = ({ title, des, src, websiteLink, category, featured = false }) => {
  return (
    <Reveal className={featured ? "col-span-full" : ""}>
      <article
        className={`project-card glass spotlight w-full h-full p-3 flex flex-col ${
          featured ? "project-card-featured" : ""
        }`}
        onMouseMove={trackPointer}
      >
        <div className="w-full overflow-hidden rounded-[1.25rem] bg-line/5">
          {src ? (
            <img
              className="project-image"
              src={src}
              alt={`${title} project preview`}
              loading="lazy"
            />
          ) : (
            <div className="project-image project-preview-placeholder">{title}</div>
          )}
        </div>
        <div
          className={`flex flex-1 flex-col items-start gap-3 ${
            featured ? "justify-center p-5 lg:p-8" : "p-4"
          }`}
        >
          {category && <span className="eyebrow">{category}</span>}
          <h3
            className={`font-titleFont font-extrabold tracking-tight text-ink ${
              featured ? "text-3xl md:text-4xl" : "text-xl"
            }`}
          >
            {title}
          </h3>
          <p className="text-sm leading-7 text-muted">{des}</p>
          <a
            href={websiteLink}
            target="_blank"
            rel="noopener noreferrer"
            className="project-link mt-auto pt-2"
            aria-label={`View live project: ${title}`}
          >
            View live project <FaArrowRight aria-hidden="true" />
          </a>
        </div>
      </article>
    </Reveal>
  );
};

export default ProjectsCard;
