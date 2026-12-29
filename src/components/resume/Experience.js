import React from "react";
import { motion } from "framer-motion";
import Reveal from "../layouts/Reveal";
import { trackPointer } from "../../utils/spotlight";

const experienceData = [
  {
    role: "Associate Technical Consultant",
    company: "Infosys",
    period: "May,2025 - Present",
    duration: "1 year",
    location: "Kolkata,India",
    points: [
      "Designed and developed ServiceNow applications using JavaScript and the Glide API.",
      "Customized functionality through Business Rules, Client Scripts, UI Policies, and Script Includes.",
      "Delivered scalable solutions that improved system performance and user experience.",
    ],
  },
  {
    role: "Software Development Engineer - I",
    company: "HUDINI",
    period: "Sept,2023 - Apr, 2025",
    duration: "1 year 7 months",
    location: "Bangalore,India",
    points: [
      "Involved in and responsible for implementing user interfaces using React Js, ensuring they are visually appealing, responsive, and user-friendly.",
      "Collaborate with designers and back-end developers to create a cohesive and efficient overall system.",
      "Involve and assist junior developers, helping them grow their skills and understanding.",
    ],
  },
  {
    role: "Software Developer",
    company: "Ennoventure Technology Pvt. Ltd.",
    period: "Oct,2022 - Sept,2023",
    duration: "1 year",
    location: "Bangalore,India",
    points: [
      "Responsible for setting up the backend system of the application.",
      "Implementing UI changes using React JS on the Enovation Project.",
      "Developing and fixing bugs in the React Micro site code.",
    ],
  },
  {
    role: "Front-End Developer-Intern",
    company: "Altorum Leren Pvt. Ltd.",
    period: "Jan,2022 - Sept,2022",
    duration: "9 months",
    location: "Bangalore,India",
    points: [
      "Collaborated with fellow team members to develop 2 new websites.",
      "Assisted in constructing 100% self-contained, reusable, and testable modules and components for future utilization.",
      "Ensured the technical feasibility of implementing 50+ UI/UX designs.",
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
        2023 - 2026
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
                    <span className="tag">{job.duration}</span>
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
