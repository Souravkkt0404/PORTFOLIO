import React, { useState, useEffect } from "react";
import { Link } from "react-scroll";
import { FiMenu } from "react-icons/fi";
import { MdClose } from "react-icons/md";
import { logo } from "../../assets/";
import { mediaLinks, navLinksData } from "../../constants";
import { PERSONAL_INFO } from "../../utils/constants";

const Navbar = () => {
  const [showMenu, setShowMenu] = useState(false);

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
    <div className="navbar w-full sticky top-0 z-50 mx-auto flex justify-between items-center font-titleFont">
      <a href="#home" aria-label={`${PERSONAL_INFO.name} home`}>
        <img
          className="navbar-logo"
          src={logo}
          alt={PERSONAL_INFO.name}
        />
      </a>
      <div className="flex items-center gap-7">
        <ul className="hidden mdl:inline-flex items-center gap-6 lg:gap-8">
          {navLinksData?.map(({ _id, title, link }) => (
            <li
              className="nav-link cursor-pointer"
              key={_id}
            >
              <Link
                activeClass="active"
                to={link}
                spy={true}
                smooth={true}
                offset={-70}
                duration={500}
              >
                {title}
              </Link>
            </li>
          ))}
        </ul>
        <Link
          to="contact"
          smooth={true}
          offset={-70}
          duration={500}
          className="primary-button hidden mdl:inline-flex min-h-10 px-4 py-2 text-xs cursor-pointer"
        >
          Let&apos;s talk
        </Link>
        <button
          onClick={() => setShowMenu(!showMenu)}
          className="mobile-menu text-xl mdl:hidden w-10 h-10 inline-flex items-center justify-center rounded-xl text-designColor cursor-pointer"
          aria-label={showMenu ? "Close menu" : "Open menu"}
          aria-expanded={showMenu}
        >
          {showMenu ? <MdClose /> : <FiMenu />}
        </button>
        {showMenu && (
          <div className="mobile-menu w-[min(86vw,360px)] h-screen fixed top-0 left-0 p-6 overflow-y-auto shadow-2xl">
            <div className="flex flex-col gap-8 py-2 relative">
              <img className="navbar-logo" src={logo} alt={PERSONAL_INFO.name} />
              <ul className="flex flex-col gap-4">
                {navLinksData?.map((item) => (
                  <li
                    key={item._id}
                    className="text-base font-normal text-gray-400 tracking-wide cursor-pointer hover:text-designColor duration-300"
                  >
                    <Link
                      onClick={() => setShowMenu(false)}
                      activeClass="active"
                      to={item.link}
                      spy={true}
                      smooth={true}
                      offset={-70}
                      duration={500}
                      className="nav-link"
                    >
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="flex flex-col gap-4">
                <h2 className="text-base uppercase font-titleFont mb-4">
                  Find me online
                </h2>
                <div className="flex gap-4">
                  {mediaLinks?.map(({ href, icon, title, id }) => (
                    <span key={id} className="bannerIcon">
                      <a
                        href={href}
                        title={title}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {icon}
                      </a>
                    </span>
                  ))}
                </div>
              </div>
              <button
                onClick={() => setShowMenu(false)}
                className="absolute top-0 right-0 text-gray-400 hover:text-designColor duration-300 text-2xl cursor-pointer"
                aria-label="Close menu"
              >
                <MdClose />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Navbar;
