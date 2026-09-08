"use client";

import { motion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";
import { ArrowUpRight } from "lucide-react";
import InteractiveAvatar from "@/components/InteractiveAvatar";

export default function HeroSection() {
  return (
    <div className="relative min-h-[85vh] flex flex-col items-center justify-center text-center px-4 pt-24 pb-16">
      <div className="max-w-3xl mx-auto flex flex-col items-center">
        {/* Interactive Profile Avatar */}
        <InteractiveAvatar size={140} />

        {/* Status Badge */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", bounce: 0, duration: 0.4 }}
          className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full glass-pill mb-4"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-xs font-medium text-neutral-600 dark:text-neutral-400">
            Open for opportunities & collaborations
          </span>
        </motion.div>

        {/* Primary Name Display */}
        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", bounce: 0, duration: 0.5, delay: 0.1 }}
          className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-neutral-900 dark:text-neutral-50 mb-4"
        >
          Albiyana Akbar Dafa Pradipa
        </motion.h1>

        {/* Dynamic Role Typewriter */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", bounce: 0, duration: 0.5, delay: 0.2 }}
          className="text-xl sm:text-2xl md:text-3xl font-medium text-neutral-500 dark:text-neutral-400 mb-6 h-10"
        >
          <span>I build </span>
          <span className="text-blue-600 dark:text-blue-400 font-semibold">
            <Typewriter
              words={[
                "software systems",
                "interactive web experiences",
                "explainable AI models",
                "scalable REST APIs",
                "desktop applications",
                "everything in between",
                "great ecosystems"
              ]}
              loop={true}
              cursor
              cursorStyle="_"
              typeSpeed={60}
              deleteSpeed={40}
              delaySpeed={1800}
            />
          </span>
        </motion.div>

        {/* Concise Statement */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", bounce: 0, duration: 0.5, delay: 0.3 }}
          className="text-base sm:text-lg text-neutral-600 dark:text-neutral-400 max-w-xl mx-auto leading-relaxed mb-10"
        >
          Software engineering student at Telkom University. Focused on frontend architectures, backend APIs, and human-centered machine learning interfaces.
        </motion.p>

        {/* Restrained CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", bounce: 0, duration: 0.5, delay: 0.4 }}
          className="flex flex-wrap items-center justify-center gap-3.5"
        >
          <motion.a
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97, transition: { duration: 0.1 } }}
            href="#projects"
            className="inline-flex items-center px-6 py-3 rounded-full bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-900 text-sm font-medium hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-colors"
          >
            Explore Projects
            <ArrowUpRight className="ml-1.5 w-4 h-4" />
          </motion.a>
          <motion.a
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97, transition: { duration: 0.1 } }}
            href="#contact"
            className="inline-flex items-center px-6 py-3 rounded-full glass-panel text-neutral-900 dark:text-neutral-100 text-sm font-medium hover:bg-neutral-500/10 transition-colors"
          >
            Contact Me
          </motion.a>
        </motion.div>
      </div>
    </div>
  );
}
