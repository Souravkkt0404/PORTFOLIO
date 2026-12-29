import React, { useState, useEffect } from "react";
import { Link } from "react-scroll";
import { motion, useScroll } from "framer-motion";
import { FiMenu } from "react-icons/fi";
import { MdClose } from "react-icons/md";
import { logo } from "../../assets/";
import { mediaLinks, navLinksData } from "../../constants";
import { PERSONAL_INFO } from "../../utils/constants";
import ThemeToggle from "./ThemeToggle";

const scrollProps = { smooth: true, offset: -80, duration: 500 };

const Navbar = () => {
  const [showMenu, setShowMenu] = useState(false);
  const [activeLink, setActiveLink] = useState("home");
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    if (showMenu) {
      document.body.classList.add("overflow-hidden");
    } else {
      document.body.classList.remove("overflow-hidden");
    }
    return () => {
      document.body.classList.remove("overflow-hidden");
    };
  }, [showMenu]);

  return (
    <header className="font-titleFont">
      <motion.div
        className="scroll-progress"
        style={{ scaleX: scrollYProgress }}
        aria-hidden="true"
      />
      <nav className="navbar glass" aria-label="Main">
        <a
          href="#home"
          className="flex items-center gap-3"
          aria-label={`${PERSONAL_INFO.name} home`}
        >
          <img className="navbar-avatar" src={logo} alt={PERSONAL_INFO.name} />
          <span className="hidden lg:block text-sm font-extrabold tracking-tight text-ink">
            {PERSONAL_INFO.name.split(" ")[0]}
          </span>
        </a>
        <ul className="hidden mdl:flex items-center">
          {navLinksData?.map(({ _id, title, link }) => (
            <li key={_id}>
              <Link
                {...scrollProps}
                href={`#${link}`}
                to={link}
                spy={true}
                activeClass="active"
                onSetActive={() => setActiveLink(link)}
                className="nav-link"
              >
                {activeLink === link && (
                  <motion.span layoutId="nav-pill" className="nav-pill" />
                )}
                <span className="relative">{title}</span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link
            {...scrollProps}
            href="#contact"
            to="contact"
            className="primary-button !hidden mdl:!inline-flex !min-h-[40px] !px-4 !py-2 !text-xs cursor-pointer"
          >
            Let&apos;s talk
          </Link>
          <button
            type="button"
            onClick={() => setShowMenu(!showMenu)}
            className="icon-button text-xl mdl:!hidden"
            aria-label={showMenu ? "Close menu" : "Open menu"}
            aria-expanded={showMenu}
          >
            {showMenu ? <MdClose /> : <FiMenu />}
          </button>
        </div>
      </nav>

      {showMenu && (
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          className="mobile-menu glass p-6 mdl:hidden"
        >
          <ul className="flex flex-col gap-1">
            {navLinksData?.map((item) => (
              <li key={item._id}>
                <Link
                  {...scrollProps}
                  onClick={() => setShowMenu(false)}
                  href={`#${item.link}`}
                  to={item.link}
                  spy={true}
                  activeClass="active"
                  className="nav-link !text-2xl !font-extrabold"
                >
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex gap-3 border-t border-line/10 pt-6">
            {mediaLinks?.map(({ href, icon, title, id }) => (
              <a
                key={id || title}
                href={href}
                title={title}
                aria-label={title}
                target="_blank"
                rel="noopener noreferrer"
                className="bannerIcon"
              >
                {icon}
              </a>
            ))}
          </div>
        </motion.div>
      )}
    </header>
  );
};

export default Navbar;
