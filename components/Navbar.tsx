"use client";
import { useEffect, useState } from "react";
import { clsx } from "clsx";

const items = [
  "CRM","Utilities","Insurance","Assets","Mutual","Research","Transact Online",
  "Goal GPS","Financial Planning","Wealth Report","Other"
];

export default function Navbar() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("theme-dark") === "true";
    setDark(saved);
    document.documentElement.classList.toggle("dark", saved);
  }, []);

  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme-dark", String(next));
  };

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-gray-900/80 backdrop-blur">
      <div className="container flex items-center justify-between py-3">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-xl bg-gray-900 dark:bg-white" />
          <span className="font-semibold">FinDash</span>
        </div>
        <nav className="hidden md:flex items-center gap-4 text-sm">
          {items.map((it) => (
            <a key={it} className={clsx("px-2 py-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer")}>
              {it}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <button onClick={toggle} className="btn">Toggle {dark ? "Light" : "Dark"}</button>
        </div>
      </div>
    </header>
  );
}
