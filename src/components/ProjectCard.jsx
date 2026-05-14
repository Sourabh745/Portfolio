"use client";

import { motion } from "framer-motion";
import { FiExternalLink, FiArrowRight } from "react-icons/fi";
import Image from "next/image";
import Link from "next/link";

export default function ProjectCard({ project, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -6 }}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card/50 backdrop-blur-sm transition-all duration-300 hover:border-primary/40 hover:shadow-xl"
    >
      <Link
        href={`/projects/${project.id}`}
        className="relative h-56 overflow-hidden bg-card block"
      >
        {project.image ? (
          <Image
            src={project.image}
            alt={project.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-110"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-linear-to-br from-purple-500/10 to-cyan-500/10">
            <span className="text-5xl">🚀</span>
          </div>
        )}

        <div className="absolute inset-0 bg-primary/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

        {project.featured && (
          <div className="absolute right-4 top-4 inline-flex h-8 min-w-22.5 items-center justify-center whitespace-nowrap rounded-full bg-primary px-4 text-xs font-bold leading-none text-white shadow-lg shadow-purple-500/30">
            Featured
          </div>
        )}

        <div className="absolute left-4 top-4 inline-flex h-8 min-w-22.5 items-center justify-center whitespace-nowrap rounded-full border border-primary/20 bg-background/70 px-4 text-xs font-medium leading-none text-primary backdrop-blur-sm">
          {project.category}
        </div>
      </Link>

      <div className="flex grow flex-col gap-4 p-6">
        <Link href={`/projects/${project.id}`}>
          <h3 className="text-xl font-bold leading-tight text-foreground transition-colors group-hover:text-primary">
            {project.title}
          </h3>
        </Link>

        <p className="line-clamp-3 text-sm leading-relaxed text-foreground/70">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2">
          {project.tags.slice(0, 4).map((tag) => (
            <span
              key={tag}
              className="inline-flex h-8 items-center justify-center whitespace-nowrap rounded-full border border-primary/20 bg-primary/10 px-3 text-xs font-medium text-primary"
            >
              {tag}
            </span>
          ))}
          {project.tags.length > 4 && (
            <span className="inline-flex h-8 items-center text-xs text-foreground/50">
              +{project.tags.length - 4} more
            </span>
          )}
        </div>

        <div className="grow" />

        <div className="flex flex-row w-full justify-between pt-2 gap-4">
          <motion.a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="flex-1 inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-primary hover:bg-purple-700 px-4 text-sm font-semibold text-white transition-colors"
          >
            <FiExternalLink size={16} />
            Live Demo
          </motion.a>

          <Link href={`/projects/${project.id}`} className="flex-1">
            <motion.div
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="w-full h-12 inline-flex items-center justify-center gap-2 rounded-xl border border-purple-500/30 px-4 text-sm font-semibold text-purple-400 transition-all hover:bg-purple-500/10 hover:border-purple-500"
            >
              Details
              <FiArrowRight size={16} />
            </motion.div>
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
