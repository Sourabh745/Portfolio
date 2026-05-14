"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import {
  FiBriefcase,
  FiBook,
  FiCalendar,
  FiMapPin,
  FiChevronRight,
} from "react-icons/fi";

const experiences = [
  {
    id: 1,
    type: "work",
    title: "React Native Developer",
    company: "Redsky Advanced Solution Pvt ltd.",
    location: "Remote",
    period: "April 2024 - Present",
    current: true,
    description:
      "Building and maintaining scalable web applications using Next.js and Node.js. Working with a team of 5 developers on enterprise solutions.",
    achievements: [
      "Reduced page load time by 40% through optimization",
      "Built reusable component library used across 3 projects",
      "Implemented CI/CD pipeline with GitHub Actions",
      "Led frontend architecture decisions",
    ],
    tech: [
      "React.js",
      "React Native",
      "Firebase",
      "Supabase",
      "AWS",
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Docker",
    ],
  },
];

const education = [
  {
    id: 1,
    type: "education",
    title: "Bachelor of Information Technology",
    company: "Chitkara University",
    location: "Punjab, India",
    period: "2019 - 2023",
    current: false,
    description:
      "Studied core computer science fundamentals including algorithms, data structures, databases and software engineering.",
    achievements: [
      "GPA: 8.73 / 10.0",
      "Final Year Project: AI-powered web app",
    ],
    tech: ["Java", "React", "HTML5", "CSS3", "SQL", "Data Structures"],
  },
];

function TimelineCard({ item, index, isLeft }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      className={`relative mb-12 flex justify-start md:mb-16 ${
        isLeft ? "md:justify-end" : "md:justify-start"
      }`}
    >
      <motion.div
        whileHover={{ scale: 1.02 }}
        className="group w-full rounded-2xl border border-border bg-card/60 shadow-xl backdrop-blur-sm transition-all duration-300 hover:border-primary/40 md:w-[calc(50%-2.5rem)]"
      >
        <div className="flex flex-col gap-5 p-6 md:p-8">

          <div className="flex items-start justify-between gap-4">
            <div className="flex flex-col gap-1.5">
              <h3 className="text-lg font-bold leading-tight text-foreground transition-colors group-hover:text-primary md:text-xl">
                {item.title}
              </h3>
              <p className="text-sm font-semibold text-primary">
                {item.company}
              </p>
            </div>

            {item.current && (
              <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-green-500/30 bg-green-500/10 px-3 py-1.5 text-xs font-semibold text-green-400">
                <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" />
                Current
              </span>
            )}
          </div>

          <div className="flex flex-wrap gap-4">
            <span className="inline-flex items-center gap-2 text-sm text-foreground/60">
              <FiCalendar size={14} className="text-primary/70" />
              {item.period}
            </span>
            <span className="inline-flex items-center gap-2 text-sm text-foreground/60">
              <FiMapPin size={14} className="text-primary/70" />
              {item.location}
            </span>
          </div>

          <p className="text-sm leading-relaxed text-foreground/70">
            {item.description}
          </p>

          <div className="flex flex-col gap-2.5">
            {item.achievements.map((achievement, i) => (
              <div key={i} className="group/item flex items-start gap-3">
                <FiChevronRight
                  size={14}
                  className="mt-0.5 shrink-0 text-primary transition-transform duration-200 group-hover/item:translate-x-0.5"
                />
                <span className="text-sm leading-relaxed text-foreground/70">
                  {achievement}
                </span>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-2.5 pt-2">
            {item.tech.map((t) => (
              <span
                key={t}
                className="inline-flex items-center justify-center rounded-full border border-primary/20 bg-primary/10 px-3.5 py-1.5 text-center text-xs font-medium text-primary transition-all duration-200 hover:border-primary/30 hover:bg-primary/20"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </motion.div>

      <div className="absolute left-1/2 top-8 z-10 hidden -translate-x-1/2 md:flex">
        <div className="h-5 w-5 rounded-full border-4 border-background bg-primary shadow-lg shadow-purple-500/50" />
      </div>
    </motion.div>
  );
}

export default function Experience() {
  const [activeTab, setActiveTab] = useState("work");

  const displayData = activeTab === "work" ? experiences : education;

  return (
    <section
      id="experience"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-4 pt-24 text-foreground"
    >
      <div className="pointer-events-none absolute left-0 top-1/3 h-72 w-72 rounded-full bg-purple-600/5 blur-3xl" />
      <div className="pointer-events-none absolute bottom-1/4 right-0 h-96 w-96 rounded-full bg-cyan-600/5 blur-3xl" />

      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col gap-14">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center gap-4 text-center"
        >
          <span className="inline-block text-sm font-medium uppercase tracking-widest text-primary">
            My Journey
          </span>

          <h2 className="text-4xl font-bold text-foreground md:text-5xl">
            Experience &{" "}
            <span className="bg-linear-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
              Education
            </span>
          </h2>

          <p className="max-w-xl text-base text-foreground/70">
            My professional journey and educational background that shaped who I
            am as a developer.
          </p>

          <div className="h-1 w-20 rounded-full bg-linear-to-r from-purple-500 to-cyan-500" />
        </motion.div>

        <div className="flex flex-wrap items-center justify-center gap-3 md:gap-4">
          <motion.button
            onClick={() => setActiveTab("work")}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`inline-flex min-w-42.5 cursor-pointer items-center justify-center gap-2.5 rounded-xl px-6 py-3.5 text-sm font-medium transition-all duration-300 ${
              activeTab === "work"
                ? "bg-linear-to-r from-purple-600 to-cyan-600 text-white shadow-lg shadow-purple-500/25"
                : "border border-border text-foreground/70 hover:border-primary hover:text-primary"
            }`}
          >
            <FiBriefcase size={16} />
            <span>Work Experience</span>
          </motion.button>

          <motion.button
            onClick={() => setActiveTab("education")}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`inline-flex min-w-42.5 cursor-pointer items-center justify-center gap-2.5 rounded-xl px-6 py-3.5 text-sm font-medium transition-all duration-300 ${
              activeTab === "education"
                ? "bg-linear-to-r from-purple-600 to-cyan-600 text-white shadow-lg shadow-purple-500/25"
                : "border border-border text-foreground/70 hover:border-primary hover:text-primary"
            }`}
          >
            <FiBook size={16} />
            <span>Education</span>
          </motion.button>
        </div>

        <div className="relative">
          <div className="absolute bottom-0 left-1/2 top-0 hidden w-0.5 -translate-x-1/2 bg-linear-to-b from-primary via-primary/50 to-transparent md:block" />

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              {displayData.map((item, index) => (
                <TimelineCard
                  key={item.id}
                  item={item}
                  index={index}
                  isLeft={index % 2 === 0}
                />
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}