"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { FaLinkedin, FaGithub, FaInstagram, FaEnvelope, FaCubes } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FaPython } from "react-icons/fa6";
import {
  SiNextdotjs,
  SiTailwindcss,
  SiPostgresql,
  SiSupabase,
  SiTypescript,
  SiCelery,
  SiDocker,
  SiRedis,
  SiGit,
  SiFastapi,
  SiReact,
  SiJavascript,
} from "react-icons/si";
import styles from './GlowingBorder.module.css';

const techStack = [
  { name: "Next.js", icon: SiNextdotjs, color: "#FFFFFF", hoverClass: "hover:text-white" },
  { name: "TypeScript", icon: SiTypescript, color: "#3178C6", hoverClass: "hover:text-sky-300" },
  { name: "Celery", icon: SiCelery, color: "#37814A", hoverClass: "hover:text-green-400" },
  { name: "FastAPI", icon: SiFastapi, color: "#009688", hoverClass: "hover:text-teal-300" },
  { name: "Python", icon: FaPython, color: "#3776AB", hoverClass: "hover:text-blue-300" },
  { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1", hoverClass: "hover:text-blue-300" },
  { name: "Supabase", icon: SiSupabase, color: "#3ECF8E", hoverClass: "hover:text-emerald-400" },
  { name: "Redis", icon: SiRedis, color: "#DC382D", hoverClass: "hover:text-red-400" },
  { name: "React", icon: SiReact, color: "#61DAFB", hoverClass: "hover:text-cyan-300" },
  { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E", hoverClass: "hover:text-yellow-300" },
  { name: "Docker", icon: SiDocker, color: "#2496ED", hoverClass: "hover:text-sky-400" },
  { name: "Git", icon: SiGit, color: "#F05032", hoverClass: "hover:text-orange-400" },
  { name: "shadcn/ui", icon: FaCubes, color: "#A855F7", hoverClass: "hover:text-purple-400" },
  { name: "Tailwind CSS", icon: SiTailwindcss, color: "#38BDF8", hoverClass: "hover:text-cyan-300" },
];

export default function HeroSection() {
  return (
    <>
      {/* Hero */}
      <section id="hero" className="w-full pt-25 min-h-screen flex items-center justify-center bg-[#071026] text-white relative overflow-hidden px-6">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-teal-500/10 blur-[120px] rounded-full" />

        <div className="container mx-auto flex flex-col-reverse md:flex-row items-center gap-12 relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex-1 text-center md:text-left space-y-6"
          >
            <p className="inline-flex premium-card-soft px-4 py-2 rounded-full text-blue-300 font-mono tracking-[0.18em] text-[11px] uppercase">Open to High-Impact 2027 Opportunities</p>

            <p className="text-lg sm:text-xl text-blue-200/80 font-medium">
              Hi, I&apos;m <span className="text-white font-semibold">Ayokunle Shittu</span>
            </p>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight drop-shadow-[0_14px_30px_rgba(2,8,20,0.5)]">
              <span className="bg-gradient-to-r from-blue-400 via-teal-200 to-green-300 bg-clip-text text-transparent">
                Software Engineer
              </span>
            </h1>

            <div className="space-y-6">
              <p className="text-blue-100/85 text-base md:text-lg max-w-2xl leading-relaxed">
                <span className="block mb-4">
                  Software Engineer focused on backend engineering, distributed systems, and AI engineering, building scalable, intelligent software products.
                </span>

                <span className="flex items-center gap-3 text-white/90 italic font-medium border-l-4 border-blue-500 pl-4 bg-blue-500/5 py-3 rounded-r-lg">
                  <span className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-blue-500"></span>
                  </span>
                  Available for freelance projects, contract work, and full-time opportunities
                </span>
              </p>
            </div>

            <div className="premium-card-soft rounded-2xl px-6 py-5 w-fit md:w-full max-w-2xl mx-auto md:mx-0">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
                <p className="text-[11px] uppercase tracking-[0.22em] text-blue-300/80 font-semibold">Core Technologies</p>
              </div>
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 md:gap-3.5">
                {techStack.map((tech, index) => {
                  const Icon = tech.icon;
                  return (
                    <motion.div
                      key={tech.name}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.4, delay: index * 0.05 }}
                      title={tech.name}
                      className={`group relative inline-flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl border border-blue-200/10 bg-gradient-to-br from-[#0d1b3a]/80 to-[#071026]/90 text-blue-300/70 shadow-[0_8px_24px_rgba(2,8,24,0.5),inset_0_1px_0_rgba(255,255,255,0.04)] transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-300/30 hover:shadow-[0_12px_32px_rgba(2,8,24,0.7),0_0_20px_rgba(56,189,248,0.15),inset_0_1px_0_rgba(255,255,255,0.08)] ${tech.hoverClass}`}
                    >
                      <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/8 flex items-center justify-center shadow-[0_4px_12px_rgba(0,0,0,0.3)] group-hover:scale-105 transition-transform duration-300">
                        {tech.name === "Python" ? (
                          <span className="relative flex w-[17px] h-[17px]">
                            <Icon size={17} color="#3776AB" className="drop-shadow-[0_0_6px_rgba(125,211,252,0.15)]" />
                            <span className="absolute inset-0 overflow-hidden" style={{ clipPath: "inset(50% 0 0 0)" }}>
                              <Icon size={17} color="#FFD43B" />
                            </span>
                          </span>
                        ) : (
                          <Icon size={17} color={tech.color} className="drop-shadow-[0_0_6px_rgba(125,211,252,0.15)]" />
                        )}
                      </div>
                      <span className="text-[13px] font-medium tracking-wide">{tech.name}</span>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-wrap justify-center md:justify-start gap-3 pt-4">
              <a href="#projects" className="premium-button premium-shine rounded-full bg-blue-500 px-6 py-3 font-bold text-white shadow-[0_12px_30px_rgba(59,130,246,0.25)]">
                Explore my work <span aria-hidden="true">↗</span>
              </a>
              <a href="#contacts" className="rounded-full border border-blue-200/20 bg-white/5 px-6 py-3 font-bold text-blue-100 backdrop-blur-md hover:bg-white/10">
                Let&apos;s connect
              </a>
            </div>

            <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 pt-2 text-sm text-blue-200/70">
              <span className="mr-1 text-xs uppercase tracking-[0.18em] text-blue-300/60">Find me</span>
              {[
                { href: "https://github.com/Ayostack-web", label: "GitHub", icon: FaGithub },
                { href: "https://www.linkedin.com/in/ayokunle-shittu-560a9a162", label: "LinkedIn", icon: FaLinkedin },
                { href: "https://x.com/ayostackdev", label: "X", icon: FaXTwitter },
                { href: "https://www.instagram.com/ayokunle_shittu/", label: "Instagram", icon: FaInstagram },
                { href: "mailto:ayokunleshittu@gmail.com", label: "Email", icon: FaEnvelope },
              ].map(({ href, label, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-blue-200/15 bg-blue-500/5 text-blue-200 transition-colors hover:border-blue-300/40 hover:bg-blue-500/15 hover:text-white"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex-1 flex justify-center"
          >
            <div className="relative group">
              <div className={`absolute -inset-1 rounded-full blur-md opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 ${styles.card}`}
                   style={{ padding: 0, borderRadius: '50%', minHeight: 'auto' }}>
              </div>
              <div className="relative w-64 h-66 sm:w-80 sm:h-80 rounded-full overflow-hidden border-2 border-[#071026] z-10">
                <Image
                  src="/toffee-3514~2.jpg"
                  alt="Ayokunle Shittu"
                  fill
                  priority
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About — below hero */}
      <section id="about" className="py-14 px-6 bg-[#071026]">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true, amount: 0.2 }}
            className="premium-card-soft rounded-2xl p-6 md:p-10 border border-blue-200/20 bg-[#0b1733]/75 text-blue-100 shadow-[0_22px_52px_rgba(2,8,24,0.62),0_0_24px_rgba(59,130,246,0.12),inset_0_1px_0_rgba(255,255,255,0.08)] max-w-5xl mx-auto grid md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] gap-8 items-center"
          >
            <div className="relative aspect-[4/5] w-full max-w-xs mx-auto overflow-hidden rounded-2xl border border-blue-200/20">
              <Image src="/ayokunle-shittu-about.jpg" alt="Ayokunle Shittu, software engineer" fill sizes="(max-width: 768px) 80vw, 320px" className="object-cover" />
            </div>
            <div>
            <p className="text-[11px] uppercase tracking-[0.24em] text-blue-300/80 mb-3">About Me</p>
            <h2 className="text-2xl md:text-3xl font-bold premium-gradient-title mb-6">Engineering reliable systems with purpose.</h2>
            <div className="space-y-5 text-blue-100/88 text-[15px] md:text-[17px] leading-8 md:leading-8">
              <p>
                I&apos;m a Software Engineer focused on backend engineering, distributed systems, and building scalable, intelligent software products—turning complex problems into reliable solutions through thoughtful architecture and clean code.
              </p>
              <p>
                My experience spans frontend and full-stack development, with growing specialisation in backend architecture, async processing, databases, cloud infrastructure, and AI engineering.
              </p>
            </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
