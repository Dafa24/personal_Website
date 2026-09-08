"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { GithubIcon, LinkedinIcon } from "@/components/Icons";

const navItems = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 pt-4 md:pt-6 pointer-events-none">
        <nav
          className={`pointer-events-auto w-full max-w-4xl rounded-full px-5 py-2.5 transition-all duration-300 ${
            scrolled
              ? "glass-panel shadow-sm shadow-black/5"
              : "bg-transparent border border-transparent"
          }`}
        >
          <div className="flex items-center justify-between">
            {/* Monogram Logo */}
            <Link
              href="#hero"
              className="text-sm font-semibold tracking-tight text-neutral-900 dark:text-neutral-100 hover:opacity-75 transition-opacity"
            >
              Dafa Pradipa
            </Link>

            {/* Desktop Navigation Links */}
            <div className="hidden md:flex items-center space-x-1">
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="px-3.5 py-1.5 text-xs font-medium text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 rounded-full hover:bg-neutral-500/10 transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </div>

            {/* Social Links & Mobile Trigger */}
            <div className="flex items-center space-x-2">
              <div className="hidden md:flex items-center space-x-1 pl-2 border-l border-neutral-200 dark:border-neutral-800">
                <a
                  href="https://github.com/Dafa24"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="p-1.5 text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 rounded-full hover:bg-neutral-500/10 transition-colors"
                >
                  <GithubIcon size={16} />
                </a>
                <a
                  href="https://linkedin.com/in/dafapradipa"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="p-1.5 text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 rounded-full hover:bg-neutral-500/10 transition-colors"
                >
                  <LinkedinIcon size={16} />
                </a>
              </div>

              {/* Mobile Menu Toggle */}
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsOpen(!isOpen)}
                className="md:hidden p-1.5 text-neutral-700 dark:text-neutral-300 rounded-full hover:bg-neutral-500/10 transition-colors"
                aria-label={isOpen ? "Close menu" : "Open menu"}
              >
                {isOpen ? <X size={18} /> : <Menu size={18} />}
              </motion.button>
            </div>
          </div>
        </nav>
      </header>

      {/* Mobile Menu Overlay Sheet */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ type: "spring", bounce: 0, duration: 0.3 }}
            className="fixed inset-x-4 top-20 z-40 md:hidden glass-panel rounded-3xl p-6 shadow-xl"
          >
            <div className="flex flex-col space-y-3">
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="px-3 py-2 text-base font-medium text-neutral-800 dark:text-neutral-200 hover:text-blue-600 dark:hover:text-blue-400 rounded-xl transition-colors"
                >
                  {item.label}
                </Link>
              ))}
              <div className="pt-4 border-t border-neutral-200 dark:border-neutral-800 flex items-center space-x-4">
                <a
                  href="https://github.com/Dafa24"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center text-sm text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100"
                >
                  <GithubIcon size={18} className="mr-2" />
                  GitHub
                </a>
                <a
                  href="https://linkedin.com/in/dafapradipa"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center text-sm text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100"
                >
                  <LinkedinIcon size={18} className="mr-2" />
                  LinkedIn
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
