
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "./ThemeProvider";

const links = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Projects", path: "/projects" },
  { name: "Skills", path: "/skills" },
  { name: "Contact", path: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const { darkMode, setDarkMode } = useTheme();

  return (
    <nav className="sticky top-0 z-50 border-b border-gray-200 bg-white/90 px-6 py-5 backdrop-blur dark:border-gray-700 dark:bg-gray-900/90">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4">

        <Link href="/" className="text-xl font-bold tracking-wide">
          Portfolio ni Kent<span className="text-blue-600">.</span>
        </Link>

        <div className="flex flex-wrap items-center gap-2">
          {links.map((link) => (
            <Link
              key={link.path}
              href={link.path}
              className={`rounded-lg px-3 py-2 text-sm transition duration-300 hover:bg-blue-100 hover:text-blue-700 dark:hover:bg-gray-700 ${
                pathname === link.path
                  ? "bg-blue-600 text-white hover:bg-blue-700 hover:text-white"
                  : ""
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        <button
          onClick={() => setDarkMode(!darkMode)}
          className="rounded-lg border border-gray-300 px-4 py-2 text-sm transition hover:bg-gray-100 dark:border-gray-600 dark:hover:bg-gray-700"
        >
          {darkMode ? "☀ Light" : "☾ Dark"}
        </button>

      </div>
    </nav>
  );
}
