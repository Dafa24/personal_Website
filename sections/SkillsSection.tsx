"use client";

import { motion } from "framer-motion";
import { Cpu, Palette, Database, GitBranch, Users, Zap } from "lucide-react";
import { useState } from "react";

const SkillsSection = () => {
  const [activeCategory, setActiveCategory] = useState("all");

  const skillCategories = [
    { id: "languages", name: "Languages", icon: Cpu, color: "from-blue-500 to-cyan-500" },
    { id: "frontend", name: "Frontend", icon: Palette, color: "from-purple-500 to-pink-500" },
    { id: "backend", name: "Backend", icon: Database, color: "from-green-500 to-emerald-500" },
    { id: "tools", name: "Tools", icon: GitBranch, color: "from-orange-500 to-red-500" },
    { id: "design", name: "Design", icon: Users, color: "from-indigo-500 to-violet-500" },
    { id: "concepts", name: "Concepts", icon: Zap, color: "from-yellow-500 to-amber-500" },
  ];

  const skills = {
    languages: [
      { name: "Python", level: 90, description: "Machine Learning, Data Analysis" },
      { name: "Java", level: 85, description: "OOP, Android Development" },
      { name: "PHP", level: 88, description: "Backend, Laravel Framework" },
      { name: "JavaScript", level: 92, description: "Frontend, React, Node.js" },
      { name: "TypeScript", level: 85, description: "Type Safety, Next.js" },
    ],
    frontend: [
      { name: "React", level: 90, description: "Component-based UI" },
      { name: "Next.js", level: 88, description: "SSR, Static Generation" },
      { name: "Flutter", level: 85, description: "Cross-platform Mobile" },
      { name: "Tailwind CSS", level: 92, description: "Utility-first CSS" },
      { name: "Framer Motion", level: 80, description: "Animations" },
    ],
    backend: [
      { name: "Laravel", level: 88, description: "PHP Framework" },
      { name: "REST API", level: 90, description: "API Design & Integration" },
      { name: "MySQL", level: 85, description: "Database Management" },
      { name: "PostgreSQL", level: 82, description: "Advanced Queries" },
      { name: "Flask", level: 75, description: "Python Microframework" },
    ],
    tools: [
      { name: "Git", level: 90, description: "Version Control" },
      { name: "GitHub", level: 92, description: "Code Hosting & CI/CD" },
      { name: "VS Code", level: 95, description: "Development Environment" },
      { name: "Docker", level: 70, description: "Containerization" },
      { name: "Postman", level: 85, description: "API Testing" },
    ],
    design: [
      { name: "UI/UX Design", level: 85, description: "User-centered Design" },
      { name: "Figma", level: 80, description: "Prototyping & Design" },
      { name: "Design Systems", level: 75, description: "Component Libraries" },
      { name: "User Research", level: 78, description: "Usability Testing" },
      { name: "Wireframing", level: 85, description: "Layout Planning" },
    ],
    concepts: [
      { name: "OOP", level: 90, description: "Object-oriented Programming" },
      { name: "Machine Learning", level: 85, description: "AI & Predictive Models" },
      { name: "Data Preprocessing", level: 88, description: "Data Cleaning & Transformation" },
      { name: "Agile/Scrum", level: 82, description: "Project Management" },
      { name: "Clean Code", level: 90, description: "Best Practices" },
    ],
  };

  const allSkills = Object.values(skills).flat();
  const displayedSkills = activeCategory === "all" 
    ? allSkills 
    : skills[activeCategory as keyof typeof skills] || [];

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
          <Zap className="w-8 h-8 text-blue-600 dark:text-blue-400 mr-3" />
          <h2 className="text-3xl md:text-4xl font-bold">
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Skills & Expertise
            </span>
          </h2>
        </div>
        <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          Technical skills and design expertise acquired through projects, education, and professional experience.
        </p>
      </motion.div>

      {/* Category Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        viewport={{ once: true }}
        className="flex flex-wrap justify-center gap-3 mb-12"
      >
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setActiveCategory("all")}
          className={`px-4 py-2 rounded-xl font-medium transition-all ${
            activeCategory === "all"
              ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg"
              : "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
          }`}
        >
          All Skills
        </motion.button>
        
        {skillCategories.map((category, index) => {
          const Icon = category.icon;
          return (
            <motion.button
              key={category.id}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveCategory(category.id)}
              className={`px-4 py-2 rounded-xl font-medium transition-all flex items-center ${
                activeCategory === category.id
                  ? `bg-gradient-to-r ${category.color} text-white shadow-lg`
                  : "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
              }`}
            >
              <Icon className="w-4 h-4 mr-2" />
              {category.name}
            </motion.button>
          );
        })}
      </motion.div>

      {/* Skills Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {displayedSkills.map((skill, index) => (
          <motion.div
            key={`${activeCategory}-${skill.name}-${index}`}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
            viewport={{ once: true }}
            whileHover={{ y: -5 }}
            className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg"
          >
            {/* Skill header */}
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold text-gray-800 dark:text-white">
                {skill.name}
              </h3>
              <span className="text-sm font-semibold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                {skill.level}%
              </span>
            </div>

            {/* Skill description */}
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
              {skill.description}
            </p>

            {/* Progress bar */}
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5 mb-2">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${skill.level}%` }}
                transition={{ duration: 1, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="h-2.5 rounded-full bg-gradient-to-r from-blue-500 to-purple-500"
              />
            </div>

            {/* Level indicator */}
            <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400">
              <span>Beginner</span>
              <span>Intermediate</span>
              <span>Advanced</span>
              <span>Expert</span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Advanced Design Visualization - Applying Taste Skill & Better Icons */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        viewport={{ once: true }}
        className="mt-12"
      >
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-900 p-8 rounded-2xl mb-8">
          <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">
            Applied Design Thinking
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            This portfolio implements principles from advanced UI/UX resources, focusing on aesthetic appeal, 
            intuitive interactions, and polished user experiences.
          </p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { 
                title: "Visual Aesthetics", 
                desc: "Balanced color schemes & typography",
                icon: "🎨",
                color: "from-blue-400 to-cyan-400"
              },
              { 
                title: "Smart Interactions", 
                desc: "AI-inspired user responses",
                icon: "🤖",
                color: "from-purple-400 to-pink-400"
              },
              { 
                title: "Micro-animations", 
                desc: "Delightful motion details",
                icon: "✨",
                color: "from-green-400 to-emerald-400"
              },
              { 
                title: "Icon Systems", 
                desc: "Consistent visual communication",
                icon: "🔗",
                color: "from-orange-400 to-red-400"
              },
              { 
                title: "Design Systems", 
                desc: "Reusable component patterns",
                icon: "🧩",
                color: "from-indigo-400 to-violet-400"
              },
              { 
                title: "User Psychology", 
                desc: "Intuitive information flow",
                icon: "🧠",
                color: "from-yellow-400 to-amber-400"
              },
            ].map((skill, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                whileHover={{ y: -5, scale: 1.02 }}
                viewport={{ once: true }}
                className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm"
              >
                <div className="flex items-center mb-3">
                  <div className={`p-2 rounded-lg bg-gradient-to-r ${skill.color} bg-opacity-10 mr-3`}>
                    <span className="text-xl">{skill.icon}</span>
                  </div>
                  <h4 className="font-bold text-gray-800 dark:text-white">{skill.title}</h4>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400">{skill.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Enhanced Progress Bars with Better Visual Design */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg">
          <h4 className="text-lg font-bold text-gray-800 dark:text-white mb-4">
            Skill Development Timeline
          </h4>
          <div className="space-y-6">
            {[
              { skill: "Frontend Development", progress: 90, years: "3 years" },
              { skill: "Backend Systems", progress: 85, years: "2.5 years" },
              { skill: "UI/UX Design", progress: 80, years: "2 years" },
              { skill: "Machine Learning", progress: 75, years: "1.5 years" },
            ].map((item, index) => (
              <div key={index} className="space-y-2">
                <div className="flex justify-between">
                  <span className="font-medium text-gray-700 dark:text-gray-300">{item.skill}</span>
                  <span className="text-sm text-gray-500 dark:text-gray-400">{item.years}</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${item.progress}%` }}
                    transition={{ duration: 1.5, delay: index * 0.2 }}
                    viewport={{ once: true }}
                    className="h-2.5 rounded-full bg-gradient-to-r from-blue-500 to-purple-500"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default SkillsSection;