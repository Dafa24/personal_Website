"use client";

import { motion } from "framer-motion";
import { Briefcase, Calendar, MapPin, Code, GitBranch, Users } from "lucide-react";

const ExperienceSection = () => {
  const experiences = [
    {
      id: 1,
      title: "Software Developer Intern",
      company: "CAATIS – Telkom University",
      period: "Jun 2025 – Jul 2025",
      location: "Bandung, Indonesia",
      description: [
        "Developed multiple frontend modules using Flutter and integrated them with REST API endpoints",
        "Collaborated using Git branching workflow, managing feature branches and pull requests",
        "Connected frontend UI components with backend services to ensure seamless data flow"
      ],
      technologies: ["Flutter", "REST API", "Git", "Mobile Development"],
      icon: Code
    },
    {
      id: 2,
      title: "Frontend Developer & Project Manager Intern",
      company: "Internal Lecture Research – Telkom University",
      period: "Aug 2025 – Sep 2025",
      location: "Bandung, Indonesia",
      description: [
        "Built and maintained frontend features using Laravel with REST API integration",
        "Led project coordination as Project Manager, ensuring timely delivery of milestones",
        "Managed codebase via Git, reviewing team contributions and resolving merge conflicts"
      ],
      technologies: ["Laravel", "REST API", "Project Management", "Git", "Team Leadership"],
      icon: Users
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
          <Briefcase className="w-8 h-8 text-blue-600 dark:text-blue-400 mr-3" />
          <h2 className="text-3xl md:text-4xl font-bold">
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Experience
            </span>
          </h2>
        </div>
        <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          Professional journey and hands-on experience in software development and project management.
        </p>
      </motion.div>

      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-0 md:left-1/2 md:transform md:-translate-x-1/2 h-full w-1 bg-gradient-to-b from-blue-500 to-purple-500" />

        {experiences.map((exp, index) => {
          const Icon = exp.icon;
          const isEven = index % 2 === 0;
          
          return (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: isEven ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className={`relative mb-12 ${isEven ? 'md:pr-1/2 md:pl-8' : 'md:pl-1/2 md:pr-8'} pl-8`}
            >
              {/* Timeline dot */}
              <div className="absolute left-0 md:left-1/2 md:transform md:-translate-x-1/2 w-4 h-4 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 border-4 border-white dark:border-gray-900 z-10" />

              {/* Experience card */}
              <div className={`bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 ${
                isEven ? 'md:text-right' : ''
              }`}>
                {/* Icon and header */}
                <div className={`flex items-center ${isEven ? 'md:justify-end' : ''} mb-4`}>
                  <div className="p-3 rounded-xl bg-gradient-to-r from-blue-100 to-purple-100 dark:from-blue-900/30 dark:to-purple-900/30">
                    <Icon className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div className={`ml-4 ${isEven ? 'md:ml-0 md:mr-4' : ''}`}>
                    <h3 className="text-xl font-bold text-gray-800 dark:text-white">{exp.title}</h3>
                    <p className="text-blue-600 dark:text-blue-400 font-medium">{exp.company}</p>
                  </div>
                </div>

                {/* Period and location */}
                <div className={`flex items-center text-gray-600 dark:text-gray-400 mb-4 ${isEven ? 'md:justify-end' : ''}`}>
                  <Calendar className="w-4 h-4 mr-2" />
                  <span className="mr-4">{exp.period}</span>
                  <MapPin className="w-4 h-4 mr-2" />
                  <span>{exp.location}</span>
                </div>

                {/* Description */}
                <ul className={`space-y-2 mb-4 ${isEven ? 'md:text-right' : ''}`}>
                  {exp.description.map((item, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: isEven ? 20 : -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: i * 0.1 }}
                      viewport={{ once: true }}
                      className="text-gray-600 dark:text-gray-300"
                    >
                      {item}
                    </motion.li>
                  ))}
                </ul>

                    {/* Technologies with AI-assisted smart display */}
                    <div className={`flex flex-wrap gap-2 ${isEven ? 'md:justify-end' : ''}`}>
                      {exp.technologies.map((tech, i) => {
                        // AI-inspired color coding based on technology type
                        let colorClass = "bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300";
                        if (tech.includes("Flutter") || tech.includes("React") || tech.includes("Laravel")) {
                          colorClass = "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300";
                        } else if (tech.includes("Git") || tech.includes("Project")) {
                          colorClass = "bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300";
                        } else if (tech.includes("REST API") || tech.includes("Mobile")) {
                          colorClass = "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300";
                        }

                        return (
                          <motion.span
                            key={i}
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.3, delay: i * 0.1 }}
                            whileHover={{ 
                              scale: 1.1,
                              rotate: tech.includes("Git") ? 5 : 0,
                              transition: { type: "spring", stiffness: 300 }
                            }}
                            viewport={{ once: true }}
                            className={`px-3 py-1 rounded-full text-sm font-medium ${colorClass} transition-all duration-300`}
                          >
                            {tech}
                          </motion.span>
                        );
                      })}
                    </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default ExperienceSection;