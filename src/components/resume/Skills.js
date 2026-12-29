import React from "react";
import { motion } from "framer-motion";
import { skillset } from "../../constants";
import { trackPointer } from "../../utils/spotlight";

const SkillItem = ({ name, percentage, icon }) => (
  <li
    className="bento-card glass spotlight flex flex-col gap-4 !rounded-3xl p-5"
    onMouseMove={trackPointer}
  >
    <span className="skill-icon text-3xl" aria-hidden="true">
      {icon}
    </span>
    <p className="text-sm font-bold leading-5 text-ink">{name}</p>
    <div className="mt-auto flex items-center gap-3">
      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-line/10">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-designColor to-cyan-400"
          initial={{ width: 0 }}
          whileInView={{ width: percentage }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut" }}
        />
      </div>
      <span className="text-xs font-bold text-muted">{percentage}</span>
    </div>
  </li>
);

const Skills = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: { duration: 0.6 } }}
      className="w-full flex flex-col gap-5"
    >
      <div className="py-5 font-titleFont flex flex-col gap-3">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-designColor">
          Tools of the trade
        </p>
        <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-ink">
          Technologies I work with
        </h2>
        <p className="section-copy max-w-2xl">
          A broad toolkit across frontend, platform development, APIs, and
          delivery.
        </p>
      </div>

      <ul className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
        {skillset?.map((skill) => (
          <SkillItem key={skill.name} {...skill} />
        ))}
      </ul>
    </motion.div>
  );
};

export default Skills;
