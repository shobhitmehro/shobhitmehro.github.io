import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaSun, FaMoon } from "react-icons/fa";

function Header() {
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem("theme");
    return !saved || saved === "dark";
  });

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [isDark]);

  return (
    <header className="pt-4 flex items-center justify-between text-gray-800 dark:text-gray-300">
      <nav className="flex items-center gap-4">
        <Link
          to="/"
          className="text-sm text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 transition-colors"
        >
          Home
        </Link>
      </nav>
      <button
        onClick={() => setIsDark(!isDark)}
        className="p-1.5 rounded-md text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-zinc-800 transition-all duration-200"
        aria-label="Toggle theme"
      >
        {isDark ? <FaSun className="w-4 h-4" /> : <FaMoon className="w-4 h-4" />}
      </button>
    </header>
  );
}

export default Header;
