import React from "react";
import { FaArrowRight } from "react-icons/fa";

const ProjectsCard = ({ title, des, src, websiteLink, category, featured = false }) => {
  return (
    <article
      className={`project-card w-full h-full p-4 md:p-5 flex flex-col group ${
        featured ? "project-card-featured" : ""
      }`}
    >
      <div className="project-media w-full overflow-hidden rounded-xl bg-black/30">
        {src ? (
          <img
            className="project-image w-full object-cover group-hover:scale-[1.03] duration-300"
            src={src}
            alt={`${title} project preview`}
          />
        ) : (
          <div className="project-image project-preview-placeholder">
            <span className="project-preview-label">{category || "Web project"}</span>
            <span className="project-preview-title">{title}</span>
            {featured && (
              <span className="project-preview-location">Asansol · West Bengal</span>
            )}
          </div>
        )}
      </div>
      <div className="project-content w-full mt-5 flex flex-1 flex-col items-start gap-3">
        <div className="project-heading">
          <div>
            <h3 className="text-lg font-titleFont font-bold text-gray-100">
              {title}
            </h3>
            {category && (
              <span className="mt-2 inline-flex rounded-full border border-designColor/25 bg-designColor/10 px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-designColor">
                {category}
              </span>
            )}
          </div>
        </div>
        <p className="text-sm leading-7 text-gray-400">{des}</p>
        <a
          href={websiteLink}
          target="_blank"
          rel="noopener noreferrer"
          className="project-link mt-auto pt-2"
        >
          View live project <FaArrowRight aria-hidden="true" />
        </a>
      </div>
    </article>
  );
};

export default ProjectsCard;
