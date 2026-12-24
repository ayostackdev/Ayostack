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
              className="premium-card-soft overflow-hidden rounded-2xl p-4 md:p-6"
            >
              <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex items-center gap-3">
                  {project.image && (
                    <Image
                      src={project.image}
                      alt={project.name}
                      width={56}
                      height={56}
                      className="h-14 w-14 rounded-xl object-cover border border-blue-200/20 bg-white/5"
                    />
                  )}
                  <div>
                    <p className="mb-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-teal-300/80">Featured project</p>
                <h3 className="text-blue-50 font-semibold text-base md:text-lg leading-snug">
                  {project.name}
                </h3>
                  </div>
                </div>
                <span className="text-blue-300/60 text-xs font-mono whitespace-nowrap">
                  {project.date}
                </span>
              </div>

              <div className="mb-4 flex flex-wrap items-center gap-2 text-sm text-blue-300/80">
                <span className="rounded-full border border-blue-200/15 bg-blue-500/10 px-3 py-1">{project.role}</span>
                <span className="rounded-full border border-teal-200/15 bg-teal-500/10 px-3 py-1 text-teal-200/80">Next.js</span>
                <span className="rounded-full border border-teal-200/15 bg-teal-500/10 px-3 py-1 text-teal-200/80">Admin dashboard</span>
              </div>

              <p className="text-blue-100/75 text-sm leading-relaxed">
                {project.description}
              </p>

              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="premium-button mt-5 inline-flex rounded-full bg-blue-500 px-4 py-2 text-sm font-semibold text-white"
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
