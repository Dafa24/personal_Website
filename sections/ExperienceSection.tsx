"use client";

import { motion } from "framer-motion";

interface ExperienceItem {
  id: number;
  role: string;
  organization: string;
  period: string;
  location: string;
  points: string[];
  tech: string[];
}

const experiences: ExperienceItem[] = [
  {
    id: 1,
    role: "Software Developer Intern",
    organization: "CAATIS – Telkom University",
    period: "Jun 2025 – Jul 2025",
    location: "Bandung, Indonesia",
    points: [
      "Engineered frontend client modules using Flutter, integrating with secure REST API endpoints.",
      "Collaborated via Git pull request workflows, maintaining strict feature branches and code reviews.",
      "Ensured reactive state management and seamless data flow between mobile UI and backend microservices.",
    ],
    tech: ["Flutter", "REST API", "Git", "Mobile Architecture"],
  },
  {
    id: 2,
    role: "Frontend Developer & Project Coordinator Intern",
    organization: "Internal Lecture Research – Telkom University",
    period: "Aug 2025 – Sep 2025",
    location: "Bandung, Indonesia",
    points: [
      "Built responsive, accessible frontend views using Laravel blade templates and asynchronous REST calls.",
      "Coordinated project milestone deliveries and managed task backlogs for the research team.",
      "Conducted Git merge conflict resolutions and maintained codebase integrity.",
    ],
    tech: ["Laravel", "REST API", "Project Management", "Git"],
  },
];

export default function ExperienceSection() {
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
          Career
        </h2>
        <p className="text-3xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100">
          Work Experience
        </p>
      </motion.div>

      <div className="space-y-6">
        {experiences.map((exp, idx) => (
          <motion.div
            key={exp.id}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              type: "spring",
              bounce: 0,
              duration: 0.5,
              delay: idx * 0.1,
            }}
            className="glass-panel p-6 sm:p-8 rounded-3xl"
          >
            <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-3">
              <div>
                <h3 className="text-lg font-bold text-neutral-900 dark:text-neutral-100">
                  {exp.role}
                </h3>
                <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
                  {exp.organization}
                </p>
              </div>
              <span className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
                {exp.period} • {exp.location}
              </span>
            </div>

            <ul className="space-y-2 mb-6">
              {exp.points.map((point, i) => (
                <li
                  key={i}
                  className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed flex items-start"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 dark:bg-neutral-600 mt-2 mr-2.5 flex-shrink-0" />
                  {point}
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-1.5">
              {exp.tech.map((t) => (
                <span
                  key={t}
                  className="px-2.5 py-1 rounded-full text-xs font-medium glass-pill text-neutral-700 dark:text-neutral-300"
                >
                  {t}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
