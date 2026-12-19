import React from "react";
import { useTypewriter, Cursor } from "react-simple-typewriter";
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
    <div className="hero-copy w-full lgl:w-[58%] flex flex-col">
      <div className="flex flex-col gap-5">
        <p className="hero-kicker">
          {PERSONAL_INFO.role} · {PERSONAL_INFO.location}
        </p>
        <h1 className="hero-heading">
          Hi, I&apos;m <span>{PERSONAL_INFO.name.split(" ")[0]}.</span>
        </h1>
        <h2 className="hero-role">
          I build <span className="text-designColor">{text}</span>
          <Cursor
            cursorBlinking={false}
            cursorStyle="|"
            cursorColor="#a78bfa"
          />
        </h2>
        <p className="hero-description">
          Frontend-focused engineer with 4+ years of experience turning complex
          ideas into polished, accessible web products. I care about the details,
          the performance, and the people using what I build.
        </p>
        <div className="hero-actions mt-2">
          <Link
            to="projects"
            smooth={true}
            offset={-70}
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
      </div>
      <div className="hero-socials">
        <Media />
      </div>
      <div className="hero-tech" aria-label="Technologies">
        <span>React</span><span>JavaScript</span><span>ServiceNow</span><span>UI engineering</span>
      </div>
    </div>
  );
};

export default LeftBanner;
