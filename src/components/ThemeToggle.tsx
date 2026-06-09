import { useState } from "react";

export function ThemeToggle() {
  const [dark, setDark] = useState(false);

  function toggle() {
    setDark(!dark);
    document.documentElement.classList.toggle("dark");
  }

  return (
    <button
      onClick={toggle}
      aria-label="Toggle dark mode"
      className="px-3 py-1 rounded-md text-sm font-medium bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
    >
      {dark ? "Light mode" : "Dark mode"}
    </button>
  );
}
