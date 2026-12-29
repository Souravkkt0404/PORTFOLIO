import React from "react";
import { motion } from "framer-motion";
import Reveal from "../layouts/Reveal";
import { trackPointer } from "../../utils/spotlight";
import { PERSONAL_INFO } from "../../utils/constants";

const experienceData = [
  {
    role: "Associate Technical Consultant",
    company: "Infosys",
    period: "May 2025 - Present",
    location: "Kolkata,India",
    points: [
      "Develop ServiceNow applications with JavaScript and the Glide API.",
      "Customize platform behavior with Business Rules, Client Scripts, UI Policies, and Script Includes.",
      "Build scalable solutions focused on system performance and user experience.",
    ],
  },
  {
    role: "Software Development Engineer - I",
    company: "HUDINI",
    period: "September 2023 - April 2025",
    location: "Bangalore,India",
    points: [
      "Built responsive, user-friendly interfaces with React.",
      "Partnered with designers and backend developers to deliver cohesive product experiences.",
      "Supported junior developers as they developed their skills.",
    ],
  },
  {
    role: "Software Developer",
    company: "Ennoventure Technology Pvt. Ltd.",
    period: "October 2022 - September 2023",
    location: "Bangalore,India",
    points: [
      "Set up backend systems for the application.",
      "Implemented React UI updates for the Enovation project.",
      "Fixed bugs and maintained the React microsite.",
    ],
  },
  {
    role: "Front-End Developer-Intern",
    company: "Altorum Leren Pvt. Ltd.",
    period: "January 2022 - September 2022",
    location: "Bangalore,India",
    points: [
      "Collaborated with teammates to develop two websites.",
      "Contributed to self-contained, reusable, and testable modules and components.",
      "Validated the technical feasibility of 50+ UI/UX designs.",
      "Created custom directives and components.",
    ],
  },
];

const Experience = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: { duration: 0.5 } }}
      className="py-5 font-titleFont"
    >
      <p className="text-sm font-bold tracking-[0.2em] text-designColor">
        {PERSONAL_INFO.careerStart} - Present
      </p>
      <h2 className="mt-3 text-3xl md:text-4xl font-extrabold tracking-tight text-ink">
        Job Experience
      </h2>
      <ol className="timeline mt-10 flex flex-col gap-5">
        {experienceData.map((job) => (
          <li key={job.company} className="relative pl-9 md:pl-12">
            <span className="timeline-dot" aria-hidden="true" />
            <Reveal>
              <article
                className="bento-card glass spotlight grid gap-5 p-6 md:p-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]"
                onMouseMove={trackPointer}
              >
                <div className="flex flex-col items-start gap-3">
                  <h3 className="text-xl md:text-2xl font-extrabold tracking-tight text-ink">
                    {job.role}
                  </h3>
                  <p className="text-base font-bold text-designColor">
                    {job.company}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <span className="tag">{job.period}</span>
                    <span className="tag">{job.location}</span>
                  </div>
                </div>
                <ul className="flex list-disc flex-col gap-2 pl-4 text-sm leading-7 text-muted marker:text-designColor">
                  {job.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </article>
            </Reveal>
          </li>
        ))}
      </ol>
    </motion.div>
  );
};

export default Experience;
