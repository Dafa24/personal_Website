"use client";

import { motion } from "framer-motion";

interface SkillCategory {
  title: string;
  skills: string[];
}

const skillCategories: SkillCategory[] = [
  {
    title: "Languages",
    skills: ["Python", "JavaScript", "TypeScript", "PHP", "Java", "SQL"],
  },
  {
    title: "Frontend & Mobile",
    skills: ["React", "Next.js", "Flutter", "Tailwind CSS", "Framer Motion"],
  },
  {
    title: "Backend & Systems",
    skills: ["Laravel", "REST APIs", "Flask", "MySQL", "PostgreSQL"],
  },
  {
    title: "Tools & Workflow",
    skills: ["Git", "GitHub", "VS Code", "Postman", "Docker"],
  },
  {
    title: "Concepts & Design",
    skills: ["Machine Learning", "Explainable AI (SHAP)", "OOP", "Agile", "UI/UX Prototyping"],
  },
];

export default function SkillsSection() {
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
          Capabilities
        </h2>
        <p className="text-3xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100">
          Skills & Technologies
        </p>
      </motion.div>

      <div className="space-y-6">
        {skillCategories.map((cat, idx) => (
          <motion.div
            key={cat.title}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              type: "spring",
              bounce: 0,
              duration: 0.5,
              delay: idx * 0.05,
            }}
            className="glass-panel p-5 rounded-3xl"
          >
            <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-400 dark:text-neutral-500 mb-3 px-1">
              {cat.title}
            </h3>
            <div className="flex flex-wrap gap-2">
              {cat.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1.5 rounded-full text-xs font-medium glass-pill text-neutral-800 dark:text-neutral-200"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
