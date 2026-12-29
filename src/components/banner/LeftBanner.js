import React from "react";
import { useTypewriter, Cursor } from "react-simple-typewriter";
import { motion } from "framer-motion";
import Media from "./Media";
import { Link } from "react-scroll";
import { FaArrowRight, FaDownload } from "react-icons/fa";
import { PERSONAL_INFO } from "../../utils/constants";

const LeftBanner = () => {
  const [text] = useTypewriter({
    words: [
      "frontend experiences.",
      "thoughtful interfaces.",
      "products people love.",
    ],
    loop: true,
    typeSpeed: 20,
    deleteSpeed: 10,
    delaySpeed: 2000,
  });
  return (
    <motion.div
      className="hero-copy"
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <p className="status-badge glass">
        <span className="status-dot" aria-hidden="true" />
        Open to meaningful projects
      </p>
      <p className="hero-kicker">
        {PERSONAL_INFO.role} · {PERSONAL_INFO.location}
      </p>
      <h1 className="hero-heading">
        Hi, I&apos;m{" "}
        <span className="gradient-text">
          {PERSONAL_INFO.name.split(" ")[0]}.
        </span>
      </h1>
      <h2 className="hero-role font-serifAccent">
        I build <span className="text-designColor">{text}</span>
        <Cursor
          cursorBlinking={false}
          cursorStyle="|"
          cursorColor="rgb(var(--accent))"
        />
      </h2>
      <p className="hero-description">
        Frontend-focused engineer turning complex ideas into polished, accessible
        web products. My development journey began in {PERSONAL_INFO.careerStart},
        including my frontend internship. I care about the details, the
        performance, and the people using what I build.
      </p>
      <div className="hero-actions">
        <Link
          href="#projects"
          to="projects"
          smooth={true}
          offset={-80}
          duration={500}
          className="primary-button cursor-pointer"
        >
          Explore my work <FaArrowRight className="text-xs" />
        </Link>
        <a
          href={PERSONAL_INFO.resumeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="secondary-button"
        >
          View resume <FaDownload className="text-xs" />
        </a>
      </div>
      <div className="hero-socials">
        <Media />
      </div>
    </motion.div>
  );
};

export default LeftBanner;
