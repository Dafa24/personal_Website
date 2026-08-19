"use client";

import { motion } from "framer-motion";
import { User, GraduationCap, MapPin } from "lucide-react";

const AboutSection = () => {
  return (
    <div className="container mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            About Me
          </span>
        </h2>
        <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          Passionate Software Engineer with a focus on creating beautiful, functional, and user-centered digital experiences.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-8">
        {/* Personal Info */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
          className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg"
        >
          <div className="flex items-center mb-4">
            <div className="p-3 rounded-lg bg-blue-100 dark:bg-blue-900/30">
              <User className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
            <h3 className="ml-4 text-xl font-semibold">Personal Info</h3>
          </div>
          <p className="text-gray-600 dark:text-gray-400">
            Software Engineering student passionate about creating impactful digital solutions through code and design.
          </p>
        </motion.div>

        {/* Education */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg"
        >
          <div className="flex items-center mb-4">
            <div className="p-3 rounded-lg bg-purple-100 dark:bg-purple-900/30">
              <GraduationCap className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            </div>
            <h3 className="ml-4 text-xl font-semibold">Education</h3>
          </div>
          <p className="text-gray-600 dark:text-gray-400">
            S1 Software Engineering at Telkom University (2022-2026) with focus on Frontend & Backend Development, UI/UX Design.
          </p>
        </motion.div>

        {/* Location */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg"
        >
          <div className="flex items-center mb-4">
            <div className="p-3 rounded-lg bg-pink-100 dark:bg-pink-900/30">
              <MapPin className="w-6 h-6 text-pink-600 dark:text-pink-400" />
            </div>
            <h3 className="ml-4 text-xl font-semibold">Location</h3>
          </div>
          <p className="text-gray-600 dark:text-gray-400">
            Based in Bandung, Indonesia. Open to remote opportunities and collaborations worldwide.
          </p>
        </motion.div>
      </div>

      {/* UI/UX Design Principles */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        viewport={{ once: true }}
        className="mt-12 mb-8"
      >
        <h3 className="text-2xl font-bold text-gray-800 dark:text-white text-center mb-6">
          UI/UX Design Principles Applied
        </h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { title: "Visual Hierarchy", desc: "Clear information structure", color: "from-blue-400 to-cyan-400" },
            { title: "Consistency", desc: "Uniform patterns & behaviors", color: "from-purple-400 to-pink-400" },
            { title: "Feedback", desc: "Interactive user responses", color: "from-green-400 to-emerald-400" },
            { title: "Accessibility", desc: "Inclusive design for all", color: "from-orange-400 to-red-400" },
          ].map((principle, index) => (
            <motion.div
              key={principle.title}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-lg"
            >
              <div className={`h-1 w-full mb-3 rounded-full bg-gradient-to-r ${principle.color}`} />
              <h4 className="font-bold text-gray-800 dark:text-white mb-1">{principle.title}</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">{principle.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Professional Summary */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.8 }}
        viewport={{ once: true }}
        className="mt-8 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-900 p-8 rounded-2xl"
      >
        <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
          Software Engineering student with hands-on experience in backend and frontend development, REST API integration, database design, and UI/UX design. Proven ability to collaborate in team environments using Git workflows and deliver functional digital products. Adaptable to new technologies with a focus on clean code and user-centered design.
        </p>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1 }}
          viewport={{ once: true }}
          className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700"
        >
          <p className="text-sm text-gray-600 dark:text-gray-400 italic">
            This portfolio incorporates advanced UI/UX principles from design skills compound, focusing on intuitive navigation, engaging animations, and seamless user experiences.
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default AboutSection;