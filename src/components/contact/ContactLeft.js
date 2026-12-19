import React from "react";
import { FaLinkedinIn, FaFilePdf } from "react-icons/fa";
import { SiGithub, SiGmail } from "react-icons/si";
import { contactImg } from "../../assets/index";
import { PERSONAL_INFO } from "../../utils/constants";

const ContactLeft = () => {
  return (
    <div className="contact-panel w-full lgl:w-[35%] h-full p-4 md:p-7 rounded-lg flex flex-col gap-5 justify-center">
      <img
        className="w-full h-56 object-cover object-[50%_30%] rounded-xl mb-2"
        src={contactImg}
        alt={PERSONAL_INFO.name}
      />
      <div className="flex flex-col gap-1">
        <h3 className="text-2xl font-bold text-white">{PERSONAL_INFO.name}</h3>
        <p className="text-sm font-medium text-designColor">
          {PERSONAL_INFO.specialty} · {PERSONAL_INFO.role}
        </p>
        <p className="mt-3 text-sm leading-7 text-gray-400">
          Building responsive web experiences and practical platform solutions.
        </p>
        <p className="mt-3 text-sm text-gray-400">
          Location <span className="ml-2 text-lightText">{PERSONAL_INFO.location}</span>
        </p>
        <p className="text-sm text-gray-400">
          Email{" "}
          <a
            className="ml-2 text-lightText hover:text-designColor"
            href={`mailto:${PERSONAL_INFO.email}`}
          >
            {PERSONAL_INFO.email}
          </a>
        </p>
        <p className="text-sm text-gray-400">
          Phone{" "}
          <a
            className="ml-2 text-lightText hover:text-designColor"
            href={`tel:${PERSONAL_INFO.phoneHref}`}
          >
            {PERSONAL_INFO.phone}
          </a>
        </p>
      </div>
      <div className="flex flex-col gap-0">
        <h2 className="eyebrow mb-3">Find me online</h2>
        <div className="flex gap-4">
          <span className="bannerIcon">
            <a
              href={PERSONAL_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <SiGithub />
            </a>
          </span>
          <span className="bannerIcon">
            <a href={`mailto:${PERSONAL_INFO.email}`}>
              <SiGmail />
            </a>
          </span>
          <span className="bannerIcon">
            <a
              href={PERSONAL_INFO.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaLinkedinIn />
            </a>
          </span>
          <a
            className="bannerIcon"
            href={PERSONAL_INFO.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View resume PDF"
          >
            <FaFilePdf />
          </a>
        </div>
      </div>
    </div>
  );
};

export default ContactLeft;
