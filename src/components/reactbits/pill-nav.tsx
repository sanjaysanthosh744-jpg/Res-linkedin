"use client";

import { useCallback, useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/lib/utils";

interface NavItem {
  href: string;
  label: string;
}

interface PillNavProps {
  items?: NavItem[];
  activeSection?: string;
  className?: string;
}

const navItems: NavItem[] = [
  { href: "#hero", label: "Home" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export default function PillNav({ className }: PillNavProps) {
  const [activeSection, setActiveSection] = useState("hero");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 100);
      const sections = navItems.map((item) => item.href.slice(1));
      for (const id of sections.reverse()) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 200) {
          setActiveSection(id);
          break;
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={cn(
        "fixed top-4 left-1/2 -translate-x-1/2 z-50 transition-all duration-300",
        scrolled
          ? "bg-zinc-900/80 backdrop-blur-xl border border-zinc-800 shadow-2xl shadow-indigo-500/5"
          : "bg-zinc-900/40 backdrop-blur-md border border-zinc-800/50",
        "rounded-2xl px-2 py-1.5",
        className
      )}
    >
      <ul className="flex items-center gap-1 list-none m-0 p-0">
        {navItems.map((item) => {
          const isActive = activeSection === item.href.slice(1);
          return (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById(item.href.slice(1))
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                className={cn(
                  "relative px-4 py-2 text-sm font-medium rounded-full transition-colors duration-200",
                  isActive
                    ? "text-white"
                    : "text-zinc-400 hover:text-zinc-200"
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="pill-active"
                    className="absolute inset-0 bg-indigo-500/20 rounded-full border border-indigo-500/30"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </motion.nav>
  );
}
