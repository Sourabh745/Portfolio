"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { FiCode, FiServer, FiTool } from "react-icons/fi";
import {
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiJavascript,
  SiTypescript,
  SiNodedotjs,
  SiFirebase,
  SiMongodb,
  SiGit,
  SiGithub,
  SiFigma,
  SiVercel,
  SiSupabase,
  SiPostgresql,
} from "react-icons/si";

const skillCategories = [
  {
    id: "frontend",
    label: "Frontend",
    icon: <FiCode size={18} />,
    skills: [
      {
        name: "React.js",
        icon: <SiReact className="text-cyan-400" />,
        level: 90,
        color: "from-cyan-500 to-cyan-400",
      },
      {
        name: "Next.js",
        icon: <SiNextdotjs className="text-foreground" />,
        level: 85,
        color: "from-gray-600 to-gray-400",
      },
      {
        name: "JavaScript",
        icon: <SiJavascript className="text-yellow-400" />,
        level: 88,
        color: "from-yellow-500 to-yellow-400",
      },
      {
        name: "TypeScript",
        icon: <SiTypescript className="text-blue-400" />,
        level: 75,
        color: "from-blue-500 to-blue-400",
      },
      {
        name: "Tailwind CSS",
        icon: <SiTailwindcss className="text-cyan-400" />,
        level: 92,
        color: "from-teal-500 to-cyan-400",
      },
    ],
  },
  {
    id: "backend",
    label: "Backend",
    icon: <FiServer size={18} />,
    skills: [
      {
        name: "Node.js",
        icon: <SiNodedotjs className="text-green-500" />,
        level: 78,
        color: "from-green-600 to-green-400",
      },
      {
        name: "Firebase",
        icon: <SiFirebase className="text-orange-400" />,
        level: 82,
        color: "from-orange-500 to-yellow-400",
      },
      {
        name: "Supabase",
        icon: <SiSupabase className="text-green-400" />,
        level: 72,
        color: "from-green-500 to-emerald-400",
      },
      {
        name: "MongoDB",
        icon: <SiMongodb className="text-green-500" />,
        level: 70,
        color: "from-green-600 to-green-400",
      },
      {
        name: "PostgreSQL",
        icon: <SiPostgresql className="text-blue-400" />,
        level: 65,
        color: "from-blue-600 to-blue-400",
      },
    ],
  },
  {
    id: "tools",
    label: "Tools",
    icon: <FiTool size={18} />,
    skills: [
      {
        name: "Git",
        icon: <SiGit className="text-orange-500" />,
        level: 88,
        color: "from-orange-600 to-orange-400",
      },
      {
        name: "GitHub",
        icon: <SiGithub className="text-foreground" />,
        level: 90,
        color: "from-gray-500 to-gray-400",
      },
      {
        name: "Figma",
        icon: <SiFigma className="text-pink-400" />,
        level: 65,
        color: "from-pink-500 to-purple-400",
      },
      {
        name: "Vercel",
        icon: <SiVercel className="text-foreground" />,
        level: 85,
        color: "from-gray-600 to-gray-400",
      },
    ],
  },
];

function SkillBar({
  skill,
  index,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="group"
    >
      <div className="rounded-xl border border-border bg-card/30 px-5 py-3 transition-all duration-300 hover:border-primary/30 hover:bg-card/50">
        <div className="mb-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-card/80">
              <span className="text-lg">{skill.icon}</span>
            </div>

            <span className="text-sm font-medium text-foreground/80 transition-colors group-hover:text-foreground">
              {skill.name}
            </span>
          </div>

          <span className="rounded-full bg-primary/10 px-2.5 py-1 text-xs font-bold text-primary">
            {skill.level}%
          </span>
        </div>

        <div className="h-2.5 overflow-hidden rounded-full border border-border bg-background">
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: `${skill.level}%` }}
            viewport={{ once: true }}
            transition={{
              duration: 1.2,
              delay: index * 0.1,
              ease: "easeOut",
            }}
            className={`relative h-full rounded-full bg-linear-to-r ${skill.color}`}
          >
            <div className="absolute inset-0 rounded-full bg-white/10" />
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Skills() {
  const [activeTab, setActiveTab] = useState("frontend");

  const activeCategory = skillCategories.find((cat) => cat.id === activeTab);

  return (
    <section
      id="skills"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-6 py-24 text-foreground md:px-12 lg:px-20"
    >
      <div className="pointer-events-none absolute bottom-0 right-0 h-96 w-96 rounded-full bg-cyan-600/5 blur-3xl" />
      <div className="pointer-events-none absolute left-0 top-1/3 h-72 w-72 rounded-full bg-purple-600/5 blur-3xl" />

      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col gap-14">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center gap-4 text-center"
        >
          <span className="inline-block text-sm font-medium uppercase tracking-widest text-primary">
            What I Know
          </span>

          <h2 className="text-4xl font-bold text-foreground md:text-5xl">
            My{" "}
            <span className="bg-linear-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
              Skills
            </span>
          </h2>

          <p className="max-w-xl text-base text-foreground/70">
            Technologies and tools I work with regularly to build modern web
            applications.
          </p>

          <div className="h-1 w-20 rounded-full bg-linear-to-r from-purple-500 to-cyan-500" />
        </motion.div>

        <div className="flex flex-wrap items-center justify-center gap-3 md:gap-4">
          {skillCategories.map((cat) => (
            <motion.button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`inline-flex min-h-12 min-w-32.5 cursor-pointer items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-medium transition-all duration-300 ${
                activeTab === cat.id
                  ? "bg-linear-to-r from-purple-600 to-cyan-600 text-white shadow-lg shadow-purple-500/25"
                  : "border border-border text-foreground/70 hover:border-primary hover:text-primary"
              }`}
            >
              {cat.icon}
              {cat.label}
            </motion.button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="w-full"
          >
            <div className="w-full rounded-2xl p-4 backdrop-blur-sm md:p-6 lg:p-8">
              <div className="grid grid-cols-1 items-start gap-3 md:grid-cols-2 md:gap-4">
                {activeCategory?.skills.map((skill, index) => (
                  <SkillBar key={skill.name} skill={skill} index={index} />
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center gap-8"
        >
          <p className="text-center text-sm uppercase tracking-widest text-foreground/50">
            All Technologies I Work With
          </p>

          <div className="grid w-full max-w-3xl grid-cols-4 gap-3 sm:grid-cols-5 md:grid-cols-7 md:gap-4">
            {skillCategories
              .flatMap((cat) => cat.skills)
              .map((skill, index) => (
                <motion.div
                  key={`${skill.name}-${index}`}
                  whileHover={{ scale: 1.1, y: -4 }}
                  className="group flex aspect-square cursor-default flex-col items-center justify-center gap-2 rounded-xl border border-border bg-card/50 p-3 transition-all duration-300 hover:border-primary/50"
                >
                  <span className="text-xl md:text-2xl">{skill.icon}</span>
                  <span className="text-center text-[10px] leading-tight text-foreground/60 transition-colors group-hover:text-primary md:text-xs">
                    {skill.name}
                  </span>
                </motion.div>
              ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}