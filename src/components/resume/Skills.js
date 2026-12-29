import React from "react";
import { motion } from "framer-motion";
import { skillCategories, skillset } from "../../constants";
import { trackPointer } from "../../utils/spotlight";

const SkillItem = ({ name, icon }) => (
  <li
    className="bento-card glass spotlight flex flex-col gap-4 !rounded-3xl p-5"
    onMouseMove={trackPointer}
  >
    <span className="skill-icon text-3xl" aria-hidden="true">
      {icon}
    </span>
    <p className="text-sm font-bold leading-5 text-ink">{name}</p>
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

      {skillCategories.map(({ name, description, example }) => (
        <section key={name} className="flex flex-col gap-4">
          <div>
            <h3 className="text-xl font-extrabold text-ink">{name}</h3>
            <p className="mt-2 text-sm leading-7 text-muted">{description}</p>
            {example && (
              <p className="mt-2 text-sm leading-7 text-lightText">
                <span className="font-bold">In practice: </span>{example}
              </p>
            )}
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
            {skillset.filter((skill) => skill.category === name).map((skill) => (
              <SkillItem key={skill.name} {...skill} />
            ))}
          </ul>
        </section>
      ))}
    </motion.div>
  );
};

export default Skills;
