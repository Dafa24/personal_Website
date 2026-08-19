"use client";

import { motion } from "framer-motion";
import { Palette, Layers, Zap, Sparkles, Code, CheckCircle } from "lucide-react";

const DesignSystemShowcase = () => {
  const designPrinciples = [
    {
      icon: Palette,
      title: "Color System",
      description: "Consistent gradient-based palette with semantic colors",
      examples: [
        { name: "Primary", color: "bg-gradient-to-r from-blue-500 to-purple-500" },
        { name: "Success", color: "bg-gradient-to-r from-green-500 to-emerald-500" },
        { name: "Warning", color: "bg-gradient-to-r from-orange-500 to-amber-500" },
        { name: "Error", color: "bg-gradient-to-r from-red-500 to-pink-500" },
      ]
    },
    {
      icon: Layers,
      title: "Typography Scale",
      description: "Hierarchical text system with proper spacing",
      examples: [
        { name: "Display", size: "text-4xl md:text-5xl", weight: "font-bold" },
        { name: "Heading", size: "text-2xl md:text-3xl", weight: "font-semibold" },
        { name: "Body", size: "text-base md:text-lg", weight: "font-normal" },
        { name: "Caption", size: "text-sm", weight: "font-medium" },
      ]
    },
    {
      icon: Zap,
      title: "Animation System",
      description: "Consistent motion patterns and timing functions",
      examples: [
        { name: "Fade In", animation: "animate-fade-in" },
        { name: "Slide Up", animation: "animate-slide-up" },
        { name: "Scale", animation: "scale-105 hover:scale-110" },
        { name: "Bounce", animation: "animate-bounce-slow" },
      ]
    },
    {
      icon: Sparkles,
      title: "Component Library",
      description: "Reusable components with variants and states",
      examples: [
        { name: "Buttons", variants: "Primary, Secondary, Gradient" },
        { name: "Cards", features: "Hover effects, Animations" },
        { name: "Forms", states: "Focus, Valid, Error" },
        { name: "Navigation", responsive: "Mobile, Desktop" },
      ]
    },
    {
      icon: Code,
      title: "Development Standards",
      description: "Code organization and best practices",
      examples: [
        { name: "Type Safety", tool: "TypeScript" },
        { name: "File Structure", pattern: "Feature-based" },
        { name: "Naming", convention: "Descriptive & Consistent" },
        { name: "Documentation", approach: "Self-documenting" },
      ]
    },
    {
      icon: CheckCircle,
      title: "Quality Assurance",
      description: "Testing and performance optimization",
      examples: [
        { name: "Accessibility", standard: "WCAG 2.1" },
        { name: "Performance", target: "<100ms CLS" },
        { name: "Cross-browser", support: "Modern browsers" },
        { name: "Mobile First", approach: "Responsive design" },
      ]
    },
  ];

  return (
    <div className="container mx-auto px-4 py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <div className="inline-flex items-center mb-4">
          <Sparkles className="w-8 h-8 text-blue-600 dark:text-blue-400 mr-3" />
          <h2 className="text-3xl md:text-4xl font-bold">
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Design System Implementation
            </span>
          </h2>
        </div>
        <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          Applying principles from UI/UX resources to create a consistent, scalable, and delightful design system.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {designPrinciples.map((principle, index) => {
          const Icon = principle.icon;
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ 
                y: -5,
                scale: 1.02,
                transition: { type: "spring", stiffness: 300 }
              }}
              className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-700"
            >
              {/* Header */}
              <div className="flex items-center mb-4">
                <div className="p-3 rounded-xl bg-gradient-to-r from-blue-100 to-purple-100 dark:from-blue-900/30 dark:to-purple-900/30 mr-4">
                  <Icon className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 dark:text-white">
                  {principle.title}
                </h3>
              </div>

              {/* Description */}
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                {principle.description}
              </p>

              {/* Examples */}
              <div className="space-y-3">
                {principle.examples.map((example: any, exampleIndex) => (
                  <motion.div
                    key={exampleIndex}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: exampleIndex * 0.05 }}
                    viewport={{ once: true }}
                    className="flex items-center p-3 bg-gray-50 dark:bg-gray-900/50 rounded-lg"
                  >
                    {principle.title === "Color System" ? (
                      <>
                        <div className={`w-6 h-6 rounded-full ${example.color} mr-3`} />
                        <span className="text-gray-700 dark:text-gray-300">{example.name}</span>
                      </>
                    ) : principle.title === "Typography Scale" ? (
                      <>
                        <div className="w-6 h-6 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center mr-3">
                          <span className="text-xs font-bold">Aa</span>
                        </div>
                        <div>
                          <span className={`${example.size} ${example.weight} text-gray-700 dark:text-gray-300`}>
                            {example.name}
                          </span>
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="w-2 h-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 mr-3" />
                        <div className="flex-1">
                          <span className="text-gray-700 dark:text-gray-300 font-medium">
                            {example.name}
                          </span>
                          <span className="text-sm text-gray-500 dark:text-gray-400 ml-2">
                            {(example as any).animation || (example as any).variants || (example as any).features || (example as any).states || (example as any).tool || (example as any).pattern || (example as any).convention || (example as any).approach || (example as any).standard || (example as any).target || (example as any).support}
                          </span>
                        </div>
                      </>
                    )}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Design Thinking Process Integration */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        viewport={{ once: true }}
        className="mt-12 p-8 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-900 rounded-2xl"
      >
        <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">
          Applied Design Thinking
        </h3>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          This design system implements principles from advanced UI/UX resources including:
        </p>
        
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {[
            { name: "UI Design Brain", color: "from-blue-400 to-cyan-400" },
            { name: "UI/UX Pro Max", color: "from-purple-400 to-pink-400" },
            { name: "Agent Skills", color: "from-green-400 to-emerald-400" },
            { name: "Superdesign", color: "from-orange-400 to-red-400" },
            { name: "Better Icons", color: "from-indigo-400 to-violet-400" },
            { name: "Taste Skill", color: "from-yellow-400 to-amber-400" },
          ].map((skill, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              whileHover={{ y: -3 }}
              className="text-center"
            >
              <div className={`h-2 w-full mb-2 rounded-full bg-gradient-to-r ${skill.color}`} />
              <span className="text-sm text-gray-700 dark:text-gray-300">
                {skill.name}
              </span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default DesignSystemShowcase;