import HeroSection from "@/sections/HeroSection";
import AboutSection from "@/sections/AboutSection";
import ExperienceSection from "@/sections/ExperienceSection";
import ProjectsSection from "@/sections/ProjectsSection";
import SkillsSection from "@/sections/SkillsSection";
import DesignSystemShowcase from "@/components/DesignSystemShowcase";
import ContactSection from "@/sections/ContactSection";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 dark:from-gray-900 dark:to-black">
      {/* Hero Section */}
      <section id="hero" className="relative overflow-hidden">
        <HeroSection />
      </section>

      {/* About Section */}
      <section id="about" className="py-20">
        <AboutSection />
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 bg-gray-50 dark:bg-gray-800/50">
        <ExperienceSection />
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20">
        <ProjectsSection />
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 bg-gray-50 dark:bg-gray-800/50">
        <SkillsSection />
      </section>

      {/* Design System Showcase */}
      <section id="design-system" className="py-20">
        <DesignSystemShowcase />
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20">
        <ContactSection />
      </section>

      {/* Footer */}
      <footer className="py-8 text-center text-gray-600 dark:text-gray-400 border-t border-gray-200 dark:border-gray-700">
        <div className="container mx-auto px-4">
          <p>© {new Date().getFullYear()} Albiyana Akbar Dafa Pradipa. All rights reserved.</p>
          <p className="mt-2 text-sm">Built with Next.js, Tailwind CSS & Framer Motion</p>
        </div>
      </footer>
    </div>
  );
}
