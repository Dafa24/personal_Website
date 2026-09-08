"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { GithubIcon } from "@/components/Icons";

interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  highlights: string[];
  metrics: string[];
  tech: string[];
  githubUrl: string;
  liveUrl?: string;
}

const projects: Project[] = [
  {
    id: 1,
    title: "Fraud Detection System with User-Centric XAI",
    category: "Machine Learning & Explainability",
    description:
      "End-to-end financial transaction anomaly detection platform. Integrates LightGBM with a custom SHAP Transformation Layer to convert complex algorithmic outputs into plain-language risk narratives for human auditors.",
    highlights: [
      "Trained on 100K-transaction imbalanced financial dataset (1:99 ratio) with SMOTE.",
      "Achieved 88% Recall and 0.96 AUC-ROC.",
      "Auditor cognitive load validated via NASA-TLX test framework.",
    ],
    metrics: ["88% Recall", "0.96 AUC-ROC", "100K Dataset"],
    tech: ["Python", "LightGBM", "SHAP", "Flask", "Machine Learning"],
    githubUrl: "https://github.com/Dafa24",
  },
  {
    id: 2,
    title: "AI-Integrated Learning Management System",
    category: "Web Platform & AI Integration",
    description:
      "Modern LMS prototype augmenting campus academic operations with OpenAI-powered conversational tutors for instant interactive Q&A and curriculum support.",
    highlights: [
      "OpenAI API contextual prompt piping for verified study assistance.",
      "Complete RESTful endpoint architecture connecting front-facing SPA with Laravel.",
      "Full role-based authentication and course tracking system.",
    ],
    metrics: ["OpenAI API", "REST Architecture", "Role Auth"],
    tech: ["Laravel", "OpenAI API", "REST API", "MySQL", "JavaScript"],
    githubUrl: "https://github.com/Dafa24",
  },
  {
    id: 3,
    title: "E-Laman Hati Platform",
    category: "Government Mobile & Web Ecosystem",
    description:
      "Official pet tracking and registration service for DKPP Kabupaten Bandung, enabling unified pet health records, microchip logs, and lost pet community alerts.",
    highlights: [
      "Cross-platform Flutter mobile client paired with a centralized Laravel admin hub.",
      "Full REST API integration ensuring synchronized database transactions.",
      "Deployed for public sector administrative workflows.",
    ],
    metrics: ["Cross-Platform", "Gov Deployment", "Synchronized DB"],
    tech: ["Flutter", "Laravel", "REST API", "MySQL"],
    githubUrl: "https://github.com/Dafa24",
  },
  {
    id: 4,
    title: "Warehouse Inventory Management System",
    category: "Desktop Application & Database Management",
    description:
      "Warehouse inventory management desktop application built with .NET and SQLite, designed to streamline stock tracking, order processing, and reporting for small to medium-sized businesses.",
    highlights: [
      ".NET WinForms application with intuitive UI for inventory operations.",
      "Database integration with SQLite for local data storage and retrieval.",
      "Real-time reporting and analytics for inventory levels and order history.",
    ],
    metrics: ["Desktop App", "Inventory Management", "Synchronized DB"],
    tech: [".NET", "SQLite", "REST API"],
    githubUrl: "https://github.com/Dafa24",
  },
];

export default function ProjectsSection() {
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
          Portfolio
        </h2>
        <p className="text-3xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100">
          Featured Projects
        </p>
      </motion.div>

      <div className="space-y-8">
        {projects.map((project, idx) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              type: "spring",
              bounce: 0,
              duration: 0.5,
              delay: idx * 0.1,
            }}
            whileHover={{ y: -3 }}
            className="glass-panel p-6 sm:p-8 rounded-3xl transition-shadow hover:shadow-lg hover:shadow-black/5"
          >
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                  {project.category}
                </span>
                <h3 className="text-xl font-bold text-neutral-900 dark:text-neutral-100 mt-1">
                  {project.title}
                </h3>
              </div>
              <div className="flex items-center space-x-2 pt-1 sm:pt-0">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="View Source Code"
                  className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-full text-xs font-medium glass-pill text-neutral-700 dark:text-neutral-300 hover:bg-neutral-500/10 transition-colors"
                >
                  <GithubIcon size={14} />
                  <span>Source</span>
                </a>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="View Live Project"
                    className="inline-flex items-center space-x-1 px-3 py-1.5 rounded-full text-xs font-medium bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-900 hover:opacity-90 transition-opacity"
                  >
                    <span>Visit</span>
                    <ArrowUpRight size={14} />
                  </a>
                )}
              </div>
            </div>

            <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed mb-4">
              {project.description}
            </p>

            {/* Metrics */}
            <div className="flex flex-wrap gap-2 mb-5">
              {project.metrics.map((metric) => (
                <span
                  key={metric}
                  className="px-2.5 py-1 rounded-full text-xs font-medium bg-blue-500/10 text-blue-700 dark:text-blue-300 border border-blue-500/20"
                >
                  {metric}
                </span>
              ))}
            </div>

            {/* Bullet Highlights */}
            <ul className="space-y-1.5 mb-6">
              {project.highlights.map((h, i) => (
                <li
                  key={i}
                  className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 flex items-start"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 dark:bg-neutral-600 mt-1.5 mr-2.5 flex-shrink-0" />
                  {h}
                </li>
              ))}
            </ul>

            {/* Tech Stack */}
            <div className="flex flex-wrap gap-1.5 pt-4 border-t border-neutral-200/50 dark:border-neutral-800/50">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="px-2.5 py-0.5 rounded-full text-xs text-neutral-500 dark:text-neutral-400 glass-pill"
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
