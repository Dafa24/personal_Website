"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin, ArrowUpRight } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/Icons";

const contactMethods = [
  {
    icon: Mail,
    label: "Email",
    value: "akbarpradipa@gmail.com",
    href: "mailto:akbarpradipa@gmail.com",
    action: "Send Email",
  },
  {
    icon: LinkedinIcon,
    label: "LinkedIn",
    value: "linkedin.com/in/dafapradipa",
    href: "https://linkedin.com/in/dafapradipa",
    action: "Connect",
  },
  {
    icon: GithubIcon,
    label: "GitHub",
    value: "github.com/Dafa24",
    href: "https://github.com/Dafa24",
    action: "View Profile",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+62 815-4804-5546",
    href: "tel:+6281548045546",
    action: "Call",
  },
];

export default function ContactSection() {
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
          Connect
        </h2>
        <p className="text-3xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100">
          Get In Touch
        </p>
        <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-2 max-w-md mx-auto">
          Whether you have an opportunity, question, or project idea, feel free to reach out directly.
        </p>
      </motion.div>

      <div className="grid sm:grid-cols-2 gap-4">
        {contactMethods.map((method, idx) => {
          const Icon = method.icon;
          return (
            <motion.a
              key={method.label}
              href={method.href}
              target={method.href.startsWith("http") ? "_blank" : undefined}
              rel={method.href.startsWith("http") ? "noopener noreferrer" : undefined}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                type: "spring",
                bounce: 0,
                duration: 0.5,
                delay: idx * 0.05,
              }}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98, transition: { duration: 0.1 } }}
              className="glass-panel p-5 rounded-3xl flex items-center justify-between group transition-shadow hover:shadow-md hover:shadow-black/5"
            >
              <div className="flex items-center space-x-3.5">
                <div className="w-10 h-10 rounded-2xl glass-pill flex items-center justify-center text-neutral-900 dark:text-neutral-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  <Icon size={18} />
                </div>
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-400 dark:text-neutral-500">
                    {method.label}
                  </h3>
                  <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100">
                    {method.value}
                  </p>
                </div>
              </div>
              <ArrowUpRight
                size={16}
                className="text-neutral-400 group-hover:text-neutral-900 dark:group-hover:text-neutral-100 transition-colors"
              />
            </motion.a>
          );
        })}
      </div>

      <div className="mt-6 glass-panel p-4 rounded-3xl text-center flex items-center justify-center space-x-2 text-xs text-neutral-500 dark:text-neutral-400">
        <MapPin size={14} />
        <span>Bandung, Indonesia — UTC+7</span>
      </div>
    </div>
  );
}
