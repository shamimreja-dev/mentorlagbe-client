"use client";
import { useTheme } from "next-themes";
import { FiMoon, FiSun } from "react-icons/fi";

export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  return (
    <button
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className="btn btn-ghost btn-circle"
      aria-label="Toggle theme"
    >
      <FiSun size={20} className="hidden dark:block" />
      <FiMoon size={20} className="dark:hidden" />
    </button>
  );
}