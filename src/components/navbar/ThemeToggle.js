import React, { useState } from "react";
import { FiMoon, FiSun } from "react-icons/fi";

const ThemeToggle = () => {
  const [isLight, setIsLight] = useState(
    () => document.documentElement.dataset.theme === "light"
  );

  const toggleTheme = () => {
    const theme = isLight ? "dark" : "light";
    document.documentElement.dataset.theme = theme;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", isLight ? "#07070b" : "#f5f4fa");
    try {
      localStorage.setItem("theme", theme);
    } catch (e) {
      // Storage can be unavailable (private mode); the toggle still works.
    }
    setIsLight(!isLight);
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="icon-button"
      aria-label={`Switch to ${isLight ? "dark" : "light"} theme`}
    >
      {isLight ? <FiMoon /> : <FiSun />}
    </button>
  );
};

export default ThemeToggle;
