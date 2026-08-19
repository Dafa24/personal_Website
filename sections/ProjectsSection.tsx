"use client";

import { motion } from "framer-motion";
import { Code, Brain, Heart, ExternalLink } from "lucide-react";
import { useState } from "react";

// Custom Github Icon SVG
const GithubIcon = ({ size = 20, className = "" }: { size?: number; className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const ProjectsSection = () => {
  const [activeProject, setActiveProject] = useState<number | null>(null);

  const projects = [
    {
      id: 1,
      title: "Fraud Detection System with User-Centric XAI",
      description: "End-to-end fraud detection system with explainable AI for financial transactions",
      longDescription: "Developed a comprehensive fraud detection system using machine learning to identify fraudulent transactions in imbalanced datasets. The system includes a SHAP Transformation Layer that converts mathematical outputs into plain-language risk narratives and visualizations for auditors.",
      technologies: ["Python", "LightGBM", "SHAP", "Flask", "Machine Learning"],
      metrics: ["88% Recall", "0.96 AUC-ROC", "100K transactions"],
      features: [
        "Fraud detection on 100K-transaction imbalanced dataset (1:99 ratio)",
        "Achieved 88% Recall and 0.96 AUC-ROC using LightGBM with SMOTE",
        "SHAP Transformation Layer for explainable AI outputs",
        "A/B testing and NASA-TLX questionnaire validation"
      ],
      icon: Brain,
      githubUrl: "#",
      liveUrl: "#",
      color: "from-blue-500 to-cyan-500"
    },
    {
      id: 2,
      title: "AI-Integrated Learning Management System",
      description: "Web-based LMS prototype with AI chatbot for educational support",
      longDescription: "Developed a Learning Management System prototype integrated with OpenAI API to support campus teaching-learning activities. The system features an AI chatbot for interactive Q&A, study guidance, and personalized learning assistance.",
      technologies: ["Laravel", "OpenAI API", "REST API", "MySQL", "JavaScript"],
      metrics: ["AI Chatbot", "Full REST API", "Collaborative Workflow"],
      features: [
        "AI chatbot powered by OpenAI API for educational support",
        "Full REST API integration for seamless data flow",
        "Collaborative Git workflow for team development",
        "Interactive Q&A and study guidance features"
      ],
      icon: Code,
      githubUrl: "#",
      liveUrl: "#",
      color: "from-purple-500 to-pink-500"
    },
    {
      id: 3,
      title: "E-Laman Hati App and Website",
      description: "Pet tracking application and website for DKPP Kab. Bandung",
      longDescription: "Developed both website and mobile application for tracking pets in Bandung Regency. The platform helps pet owners and local government manage pet registration, health records, and lost/found pet notifications.",
      technologies: ["Laravel", "Flutter", "REST API", "MySQL", "Mobile Development"],
      metrics: ["Cross-platform", "Full REST API", "Government Project"],
      features: [
        "Website and mobile app development for pet tracking",
        "Full REST API integration between platforms",
        "Collaborative Git workflow implementation",
        "Government project for DKPP Kab. Bandung"
      ],
      icon: Heart,
      githubUrl: "#",
      liveUrl: "#",
      color: "from-green-500 to-emerald-500"
    }
  ];

  return (
    <div className="container mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <div className="inline-flex items-center mb-4">
          <Code className="w-8 h-8 text-blue-600 dark:text-blue-400 mr-3" />
          <h2 className="text-3xl md:text-4xl font-bold">
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Projects
            </span>
          </h2>
        </div>
        <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          Showcasing technical projects that demonstrate problem-solving skills and technical expertise.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-8">
        {projects.map((project, index) => {
          const Icon = project.icon;
          
          return (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              onHoverStart={() => setActiveProject(project.id)}
              onHoverEnd={() => setActiveProject(null)}
              className="relative group"
            >
              {/* Project card with Superdesign patterns */}
              <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden h-full transform transition-all duration-300 group-hover:shadow-2xl group-hover:scale-[1.02]">
                {/* Animated gradient header */}
                <motion.div 
                  className={`h-2 bg-gradient-to-r ${project.color}`}
                  whileHover={{ scaleX: 1.1 }}
                  transition={{ duration: 0.3 }}
                />
                
                <div className="p-6">
                  {/* Icon and title with enhanced visual hierarchy */}
                  <motion.div 
                    className="flex items-center mb-4"
                    whileHover={{ x: 5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <div className={`p-3 rounded-xl bg-gradient-to-r ${project.color} bg-opacity-10 group-hover:bg-opacity-20 transition-all duration-300`}>
                      <Icon className="w-6 h-6 text-gray-800 dark:text-white" />
                    </div>
                    <div className="ml-4">
                      <h3 className="text-xl font-bold text-gray-800 dark:text-white leading-tight">
                        {project.title}
                      </h3>
                      {/* Subtle project type indicator */}
                      <div className="flex items-center mt-1">
                        <div className="w-2 h-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 mr-2" />
                        <span className="text-xs text-gray-500 dark:text-gray-400">
                          {project.id === 1 ? "Machine Learning Project" : 
                           project.id === 2 ? "Web Application" : "Full Stack Development"}
                        </span>
                      </div>
                    </div>
                  </motion.div>

                  {/* Description with improved typography */}
                  <p className="text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Metrics with animated counters */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.metrics.map((metric, i) => (
                      <motion.span
                        key={i}
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: i * 0.1 }}
                        whileHover={{ scale: 1.05 }}
                        className="px-3 py-1 bg-gradient-to-r from-blue-100 to-purple-100 dark:from-blue-900/30 dark:to-purple-900/30 text-blue-700 dark:text-blue-300 rounded-full text-sm font-medium shadow-sm"
                      >
                        {metric}
                      </motion.span>
                    ))}
                  </div>

                  {/* Technologies with smart categorization */}
                  <div className="space-y-3 mb-6">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Tech Stack</span>
                      <span className="text-xs text-gray-500 dark:text-gray-400">
                        {project.technologies.length} technologies
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, i) => {
                        // Smart color coding based on technology category
                        let badgeClass = "px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full text-sm font-medium";
                        
                        if (tech.includes("Python") || tech.includes("AI") || tech.includes("ML")) {
                          badgeClass = "px-3 py-1 bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 text-blue-700 dark:text-blue-300 rounded-full text-sm font-medium";
                        } else if (tech.includes("Laravel") || tech.includes("Flask")) {
                          badgeClass = "px-3 py-1 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 text-purple-700 dark:text-purple-300 rounded-full text-sm font-medium";
                        } else if (tech.includes("Flutter") || tech.includes("Mobile")) {
                          badgeClass = "px-3 py-1 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 text-green-700 dark:text-green-300 rounded-full text-sm font-medium";
                        }

                        return (
                          <motion.span
                            key={i}
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.3, delay: i * 0.05 }}
                            whileHover={{ 
                              scale: 1.1,
                              y: -2,
                              boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
                            }}
                            viewport={{ once: true }}
                            className={`${badgeClass} transition-all duration-300 cursor-default`}
                          >
                            {tech}
                          </motion.span>
                        );
                      })}
                    </div>
                  </div>

                  {/* Links */}
                  <div className="flex justify-between items-center pt-4 border-t border-gray-200 dark:border-gray-700">
                    <motion.a
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      href={project.githubUrl}
                      className="flex items-center text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                    >
                      <GithubIcon className="w-5 h-5 mr-2" />
                      <span className="text-sm font-medium">Code</span>
                    </motion.a>
                    
                    <motion.a
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      href={project.liveUrl}
                      className="flex items-center text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                    >
                      <ExternalLink className="w-5 h-5 mr-2" />
                      <span className="text-sm font-medium">Live Demo</span>
                    </motion.a>
                  </div>
                </div>

                {/* Expanded details on hover */}
                {activeProject === project.id && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="px-6 pb-6"
                  >
                    <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                      <h4 className="font-semibold text-gray-800 dark:text-white mb-2">Key Features:</h4>
                      <ul className="space-y-2">
                        {project.features.map((feature, i) => (
                          <li key={i} className="text-sm text-gray-600 dark:text-gray-400 flex items-start">
                            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 mr-2 flex-shrink-0" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                )}
              </div>

              {/* Glow effect */}
              <div className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${project.color} opacity-0 group-hover:opacity-10 blur-xl transition-opacity duration-300 -z-10`} />
            </motion.div>
          );
        })}
      </div>

      {/* View all projects button */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        viewport={{ once: true }}
        className="text-center mt-12"
      >
        <motion.a
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          href="https://github.com/Dafa24"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
        >
          <GithubIcon className="w-5 h-5 mr-2" />
          View More on GitHub
        </motion.a>
      </motion.div>
    </div>
  );
};

export default ProjectsSection;