import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FaReact, FaNodeJs, FaProjectDiagram } from "react-icons/fa";
import { SiJavascript, SiNextdotjs, SiTypescript } from "react-icons/si";
import { banner } from "../../assets/index";
import { PERSONAL_INFO } from "../../utils/constants";

// The tags take turns, one group of three at a time.
const chipGroups = [
  [
    { label: "React", Icon: FaReact },
    { label: "Next.js", Icon: SiNextdotjs },
    { label: "TypeScript", Icon: SiTypescript },
  ],
  [
    { label: "JavaScript", Icon: SiJavascript },
    { label: "Node.js", Icon: FaNodeJs },
    { label: "ServiceNow", Icon: FaProjectDiagram },
  ],
];

// Positions keep the tags clear of the face in the portrait.
const slots = [
  { side: "left", top: "6%" },
  { side: "right", top: "42%" },
  { side: "left", top: "88%" },
];

const SWAP_INTERVAL_MS = 3000;

const RightBanner = () => {
  const [activeGroup, setActiveGroup] = useState(0);

  useEffect(() => {
    const timer = setInterval(
      () => setActiveGroup((group) => (group + 1) % chipGroups.length),
      SWAP_INTERVAL_MS
    );
    return () => clearInterval(timer);
  }, []);

  return (
    <motion.div
      className="hero-visual"
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="hero-frame glass">
        <img
          className="hero-portrait"
          src={banner}
          alt={`${PERSONAL_INFO.name} at work`}
        />
      </div>
      <AnimatePresence mode="wait">
        <motion.div
          key={activeGroup}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
        >
          {chipGroups[activeGroup].map(({ label, Icon }, index) => (
            <div
              key={label}
              className={`hero-chip hero-chip-${slots[index].side} glass`}
              style={{
                top: slots[index].top,
                animationDelay: `${index * -2}s`,
              }}
            >
              <Icon aria-hidden="true" /> {label}
            </div>
          ))}
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
};

export default RightBanner;
