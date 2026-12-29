import React from "react";
import { animateScroll } from "react-scroll";
import { FiArrowUp } from "react-icons/fi";
import { footerSections, mediaLinks } from "../../constants";
import { PERSONAL_INFO } from "../../utils/constants";

const Footer = () => {
  return (
    <footer className="w-full border-t border-line/10 pt-14 pb-8 font-titleFont">
      <div className="grid grid-cols-1 md:grid-cols-2 lgl:grid-cols-3 gap-8">
        <div className="flex flex-col items-start gap-5">
          <p className="max-w-xs text-2xl font-extrabold leading-snug tracking-tight text-ink">
            Let&apos;s build something{" "}
            <span className="font-serifAccent gradient-text pr-1">great.</span>
          </p>
          <div className="flex gap-3">
            {mediaLinks?.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="bannerIcon"
                aria-label={link.title}
              >
                {link.icon}
              </a>
            ))}
          </div>
        </div>

        {footerSections?.map((section) => (
          <div key={section.title}>
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-designColor">
              {section.title}
            </h3>
            <ul className="mt-5 flex flex-col gap-3">
              {section.links?.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold text-muted transition-colors hover:text-ink"
                  >
                    {link.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <p className="footer-wordmark mt-12" aria-hidden="true">
        {PERSONAL_INFO.name.split(" ")[0]}
      </p>

      <div className="flex items-center justify-between gap-4 border-t border-line/10 pt-6">
        <p className="text-xs text-muted">
          © {new Date().getFullYear()} {PERSONAL_INFO.name}. Designed and built
          with care.
        </p>
        <button
          type="button"
          className="icon-button"
          onClick={() => animateScroll.scrollToTop({ duration: 500, smooth: true })}
          aria-label="Back to top"
        >
          <FiArrowUp />
        </button>
      </div>
    </footer>
  );
};

export default Footer;
