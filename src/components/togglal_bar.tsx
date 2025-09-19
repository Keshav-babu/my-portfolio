"use client";

import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const appContainer = document.getElementById("app-container");
    const storedTheme = localStorage.getItem("theme");

    if (storedTheme === "dark") {
      appContainer?.classList.add("dark");
      setIsDark(true);
    } else {
      appContainer?.classList.remove("dark");
      setIsDark(false);
    }
  }, []);

  const toggleTheme = () => {
    const appContainer = document.getElementById("app-container");
    if (!appContainer) return;

    if (isDark) {
      appContainer.classList.remove("dark");
      localStorage.setItem("theme", "light");
    } else {
      appContainer.classList.add("dark");
      localStorage.setItem("theme", "dark");
    }
    setIsDark(!isDark);
  };

  return (
    <label className="relative inline-block w-14 h-6 cursor-pointer">
      <input
        type="checkbox"
        className="peer sr-only"
        checked={isDark}
        onChange={toggleTheme}
      />
      <div className="w-full h-full bg-gray-300 dark:bg-gray-600 rounded-full transition-colors duration-300"></div>
      <div
        className="absolute top-1 left-1 w-4 h-4 bg-white rounded-full shadow-md transition-transform duration-300
          peer-checked:translate-x-6"
      />
    </label>
  );
}
