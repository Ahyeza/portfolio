"use client";

import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [isLight, setIsLight] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("portfolio-theme");
    const lightMode = savedTheme === "light";

    setIsLight(lightMode);
    document.documentElement.dataset.theme = lightMode ? "light" : "dark";
  }, []);

  function toggleTheme() {
    const nextTheme = isLight ? "dark" : "light";

    setIsLight(nextTheme === "light");
    document.documentElement.dataset.theme = nextTheme;
    localStorage.setItem("portfolio-theme", nextTheme);
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isLight ? "Switch to dark mode" : "Switch to light mode"}
      title={isLight ? "Switch to dark mode" : "Switch to light mode"}
      className="rounded-full border border-violet-400/50 px-3 py-2 text-lg text-violet-300 transition hover:bg-violet-400/10"
    >
      {isLight ? "☾" : "☀"}
    </button>
  );
}
