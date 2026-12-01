"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const projects = [
  {
    name: "C&S Unification Funaab Chapel",
    role: "Lead Full-Stack Engineer & Product Architect",
    date: "Sep 2025 - Present",
    link: "https://cssf-funaab.vercel.app",
    image: "/CSSF-FUNAAB-LOGO.jpg",
    description:
      "Architected the organization's first centralized digital platform and custom admin dashboard, streamlining content management.",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-10 px-6 bg-[#071026]">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold mb-2 text-center premium-gradient-title"
        >
          Projects
        </motion.h2>
        <p className="text-center text-blue-200/70 max-w-xl mx-auto mb-10">
          Selected projects where I&apos;ve designed and built impactful software solutions.
        </p>

        <div className="space-y-8">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              viewport={{ once: true, amount: 0.3 }}
              className="premium-card-soft rounded-xl p-4 md:p-5"
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-2">
                <h3 className="text-blue-50 font-semibold text-base md:text-lg leading-snug">
                  {project.name}
                </h3>
                <span className="text-blue-300/60 text-xs font-mono whitespace-nowrap">
                  {project.date}
                </span>
              </div>

              <div className="flex items-center gap-2 text-sm text-blue-300/80 mb-2">
                {project.image && (
                  <Image
                    src={project.image}
                    alt={project.name}
                    width={28}
                    height={28}
                    className="w-7 h-7 rounded-full object-cover border border-blue-200/20"
                  />
                )}
                <span>{project.role}</span>
              </div>

              <p className="text-blue-100/75 text-sm leading-relaxed">
                {project.description}
              </p>

              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-2 text-xs text-blue-400 hover:text-blue-300 transition-colors font-mono"
                >
                  {project.link.replace("https://", "")} ↗
                </a>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
