import React from "react";
import { FaLinkedinIn, FaFilePdf } from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";
import { SiGithub, SiGmail } from "react-icons/si";
import { contactImg } from "../../assets/index";
import { PERSONAL_INFO } from "../../utils/constants";
import { trackPointer } from "../../utils/spotlight";

const details = [
  { label: "Email", value: PERSONAL_INFO.email, href: `mailto:${PERSONAL_INFO.email}` },
  { label: "Phone", value: PERSONAL_INFO.phone, href: `tel:${PERSONAL_INFO.phoneHref}` },
  { label: "Location", value: PERSONAL_INFO.location },
];

const socials = [
  { label: "GitHub", href: PERSONAL_INFO.githubUrl, icon: <SiGithub /> },
  { label: "Email", href: `mailto:${PERSONAL_INFO.email}`, icon: <SiGmail /> },
  { label: "LinkedIn", href: PERSONAL_INFO.linkedinUrl, icon: <FaLinkedinIn /> },
  { label: "View resume PDF", href: PERSONAL_INFO.resumeUrl, icon: <FaFilePdf /> },
];

const ContactLeft = () => {
  return (
    <div
      className="contact-panel glass spotlight flex w-full flex-col gap-5 p-3 pb-6"
      onMouseMove={trackPointer}
    >
      <img
        className="w-full h-56 object-cover object-[50%_30%] rounded-[1.25rem]"
        src={contactImg}
        alt={PERSONAL_INFO.name}
      />
      <div className="relative z-10 flex flex-col gap-5 px-3">
        <div>
          <h3 className="text-2xl font-extrabold tracking-tight text-ink">
            {PERSONAL_INFO.name}
          </h3>
          <p className="mt-1 text-sm font-bold text-designColor">
            {PERSONAL_INFO.specialty} · {PERSONAL_INFO.role}
          </p>
          <p className="mt-3 text-sm leading-7 text-muted">
            Building responsive web experiences and practical platform solutions.
          </p>
        </div>
        <dl className="flex flex-col divide-y divide-line/10 border-y border-line/10">
          {details.map(({ label, value, href }) => (
            <div key={label} className="flex items-center justify-between gap-4 py-3 text-sm">
              <dt className="text-muted">{label}</dt>
              <dd className="min-w-0 break-all text-right font-semibold text-ink">
                {href ? (
                  <a href={href} className="inline-flex items-center gap-1 hover:text-designColor">
                    {value} <FiArrowUpRight className="shrink-0" aria-hidden="true" />
                  </a>
                ) : (
                  value
                )}
              </dd>
            </div>
          ))}
        </dl>
        <div className="flex gap-3">
          {socials.map(({ label, href, icon }) => (
            <a
              key={label}
              className="bannerIcon"
              href={href}
              target={href.startsWith("mailto") ? undefined : "_blank"}
              rel="noopener noreferrer"
              aria-label={label}
            >
              {icon}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ContactLeft;
