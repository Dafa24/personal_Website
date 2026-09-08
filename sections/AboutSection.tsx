"use client";

import { motion } from "framer-motion";
import { GraduationCap, MapPin, UserCheck } from "lucide-react";

export default function AboutSection() {
  const cards = [
    {
      icon: UserCheck,
      title: "Background",
      desc: "Software Engineering student passionate about crafting reliable digital systems, with hands-on experience in full-stack web and cross-platform apps.",
    },
    {
      icon: GraduationCap,
      title: "Education",
      desc: "Telkom University (2022 – 2026) — S1 Software Engineering. Rigorous study in algorithms, system architecture, database design, and UI/UX.",
    },
    {
      icon: MapPin,
      title: "Location",
      desc: "Based in Bandung, Indonesia. Available for remote roles, internships, and on-site collaborations worldwide.",
    },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ type: "spring", bounce: 0, duration: 0.5 }}
        className="text-center mb-12"
      >
        <h2 className="text-xs font-semibold uppercase tracking-widest text-neutral-400 dark:text-neutral-500 mb-2">
          Overview
        </h2>
        <p className="text-3xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100">
          About Me
        </p>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-6">
        {cards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                type: "spring",
                bounce: 0,
                duration: 0.5,
                delay: idx * 0.1,
              }}
              className="glass-panel p-6 rounded-3xl"
            >
              <div className="w-10 h-10 rounded-2xl glass-pill flex items-center justify-center mb-4 text-neutral-900 dark:text-neutral-100">
                <Icon size={20} />
              </div>
              <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-2">
                {card.title}
              </h3>
              <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                {card.desc}
              </p>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
