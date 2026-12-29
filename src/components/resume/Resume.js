import React, { useState } from "react";
import { motion } from "framer-motion";
import Title from "../layouts/Title";
import Education from "./Education";
import Skills from "./Skills";
import Experience from "./Experience";

const tabs = [
  { id: "skills", label: "Professional Skills", Panel: Skills },
  { id: "experience", label: "Experience", Panel: Experience },
  { id: "education", label: "Education", Panel: Education },
];

const Resume = () => {
  const [activeTab, setActiveTab] = useState(tabs[0].id);
  const { Panel } = tabs.find((tab) => tab.id === activeTab);

  return (
    <section id="resume" className="section-wrap w-full">
      <Title title="THE JOURNEY SO FAR" des="Experience & education" />
      <p className="section-copy -mt-8 mb-10 max-w-2xl">
        A snapshot of the teams, technologies, and learning that have shaped
        my work.
      </p>
      <div
        className="resume-tabs glass grid grid-cols-1 mdl:inline-grid mdl:grid-cols-3 w-full mdl:w-auto"
        role="tablist"
        aria-label="Resume sections"
      >
        {tabs.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            role="tab"
            id={`tab-${id}`}
            aria-selected={activeTab === id}
            aria-controls="resume-panel"
            onClick={() => setActiveTab(id)}
            className="resume-tab"
          >
            {activeTab === id && (
              <motion.span layoutId="resume-pill" className="resume-tab-pill" />
            )}
            <span className="relative">{label}</span>
          </button>
        ))}
      </div>
      <div role="tabpanel" id="resume-panel" aria-labelledby={`tab-${activeTab}`}>
        <Panel />
      </div>
    </section>
  );
};

export default Resume;
