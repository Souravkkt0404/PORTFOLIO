import React, { useState } from "react";
import Title from "../layouts/Title";
import Education from "./Education";
import Skills from "./Skills";
import Achievement from "./Achievement";
import Experience from "./Experience";

const Resume = () => {
  const [experienceData, setExperienceData] = useState(false);
  const [educationData, setEducationData] = useState(false);
  const [skillData, setSkillData] = useState(true);
  const [achievementData, setAchievementData] = useState(false);
  return (
    <section
      id="resume"
      className="section-wrap section-rule w-full border-b"
    >
      <Title title="THE JOURNEY SO FAR" des="Experience & education" />
      <p className="section-copy -mt-8 mb-10 max-w-2xl">
        A snapshot of the teams, technologies, and learning that have shaped
        my work.
      </p>
      <div>
        <ul className="resume-tabs w-full grid grid-cols-1 sm:grid-cols-3" role="tablist" aria-label="Resume sections">
          <li>
            <button
              type="button"
              role="tab"
              aria-selected={skillData}
              onClick={() => {
                setEducationData(false);
                setSkillData(true);
                setExperienceData(false);
                setAchievementData(false);
              }}
              className={`resumeLi ${skillData ? "resume-tab-active" : ""}`}
            >
              Professional Skills
            </button>
          </li>
          <li>
            <button
              type="button"
              role="tab"
              aria-selected={experienceData}
              onClick={() => {
                setEducationData(false);
                setSkillData(false);
                setExperienceData(true);
                setAchievementData(false);
              }}
              className={`resumeLi ${experienceData ? "resume-tab-active" : ""}`}
            >
              Experience
            </button>
          </li>
          <li>
            <button
              type="button"
              role="tab"
              aria-selected={educationData}
              onClick={() => {
                setEducationData(true);
                setSkillData(false);
                setExperienceData(false);
                setAchievementData(false);
              }}
              className={`resumeLi ${educationData ? "resume-tab-active" : ""}`}
            >
              Education
            </button>
          </li>
        </ul>
      </div>
      <div role="tabpanel">
        {skillData && <Skills />}
        {experienceData && <Experience />}
        {educationData && <Education />}
        {achievementData && <Achievement />}
      </div>
    </section>
  );
};

export default Resume;
