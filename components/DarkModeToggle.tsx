"use client";

import React from "react";
import { motion } from "framer-motion";

interface DarkModeToggleProps {
  darkMode: boolean;
  toggleDarkMode: () => void;
}

const DarkModeToggle: React.FC<DarkModeToggleProps> = ({
  darkMode,
  toggleDarkMode,
}) => {
  return (
    <motion.button
      onClick={toggleDarkMode}
      className="fixed top-2 right-2 sm:top-4 sm:right-4 md:top-6 md:right-6 z-50 flex items-center gap-1 sm:gap-2 md:gap-3 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-full px-2 py-1 sm:px-4 sm:py-2 md:px-6 md:py-3 shadow-lg hover:shadow-xl transition-all duration-300"
      aria-label={`Switch to ${darkMode ? "light" : "dark"} mode`}
      aria-pressed={darkMode}
      role="switch"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <span className="font-bold text-gray-800 dark:text-gray-200 text-xs sm:text-sm uppercase tracking-wide hidden md:block">
        {darkMode ? "Dark Mode" : "Light Mode"}
      </span>

      <motion.div
        className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center border border-gray-300 dark:border-gray-600"
        animate={{ rotate: darkMode ? 360 : 0 }}
        transition={{ duration: 0.5 }}
      >
        {darkMode ? (
          <svg
            className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 text-white"
            fill="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
            <circle cx="17" cy="9" r="1.5" fill="currentColor" opacity="0.7" />
            <circle cx="14" cy="6" r="1" fill="currentColor" opacity="0.5" />
          </svg>
        ) : (
          <svg
            className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 text-gray-800"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="4" strokeWidth="2" />
            <path
              strokeWidth="2"
              d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32l1.41-1.41"
            />
          </svg>
        )}
      </motion.div>
    </motion.button>
  );
};

export default DarkModeToggle;