"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ProjectCard from "./ProjectCard";

const categories = ["All", "Full Stack", "Frontend", "Backend"];

export default function Projects({ projects = [] }) {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section
      id="projects"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-6 py-24 text-foreground md:px-12 lg:px-20"
    >
      <div className="pointer-events-none absolute right-0 top-1/4 h-96 w-96 rounded-full bg-purple-600/5 blur-3xl" />
      <div className="pointer-events-none absolute bottom-1/4 left-0 h-72 w-72 rounded-full bg-cyan-600/5 blur-3xl" />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col gap-14">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center gap-4 text-center"
        >
          <span className="inline-block text-sm font-medium uppercase tracking-widest text-primary">
            What I&apos;ve Built
          </span>

          <h2 className="text-4xl font-bold text-foreground md:text-5xl">
            My{" "}
            <span className="bg-linear-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
              Projects
            </span>
          </h2>

          <p className="max-w-2xl text-base text-foreground/70">
            Here are some of my real-world projects. Each project has a live
            demo and GitHub link.
          </p>

          <div className="h-1 w-20 rounded-full bg-linear-to-r from-purple-500 to-cyan-500" />
        </motion.div>

        <div className="flex flex-wrap items-center justify-center gap-3 md:gap-4">
          {categories.map((cat) => (
            <motion.button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`inline-flex min-h-11 min-w-25 cursor-pointer items-center justify-center rounded-xl px-6 py-3 text-sm font-medium transition-all duration-300 ${
                activeCategory === cat
                  ? "bg-linear-to-r from-purple-600 to-cyan-600 text-white shadow-lg shadow-purple-500/25"
                  : "border border-border text-foreground/70 hover:border-primary hover:text-primary"
              }`}
            >
              {cat}
            </motion.button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {filtered.length > 0 ? (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8 lg:grid-cols-3">
                {filtered.map((project, index) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    index={index}
                  />
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center gap-4 py-20">
                <span className="text-5xl">🚧</span>
                <p className="text-base text-foreground/60">
                  No projects in this category yet.
                </p>
                <motion.button
                  onClick={() => setActiveCategory("All")}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="rounded-xl border border-primary/50 px-6 py-3 text-sm text-primary transition-all duration-300 hover:bg-primary/10"
                >
                  View All Projects
                </motion.button>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}