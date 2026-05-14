"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  FiArrowLeft,
  FiExternalLink,
  FiGithub,
  FiCalendar,
  FiUser,
  FiClock,
  FiChevronLeft,
  FiChevronRight,
  FiX,
  FiCheckCircle,
} from "react-icons/fi";

export default function ProjectDetailClient({ project, allProjects }) {
  const router = useRouter();
  const [activeImage, setActiveImage] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  if (!project) {
    return <div>Project Not Found</div>;
  }

  if (!project) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-background text-foreground">
        <span className="text-6xl">😕</span>
        <h1 className="text-2xl font-bold">Project Not Found</h1>
        <p className="text-foreground/60">
          The project you&apos;re looking for doesn&apos;t exist.
        </p>
        <motion.button
          onClick={() => router.push("/#projects")}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-white"
        >
          <FiArrowLeft size={16} />
          Back to Projects
        </motion.button>
      </div>
    );
  }

  const allImages = [project.image, ...project.images].filter(Boolean);

  const nextImage = () =>
    setActiveImage((prev) => (prev + 1) % allImages.length);

  const prevImage = () =>
    setActiveImage((prev) => (prev - 1 + allImages.length) % allImages.length);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="pointer-events-none fixed left-0 top-0 h-full w-full overflow-hidden">
        <div className="absolute -left-1/4 top-1/4 h-150 w-150 rounded-full bg-purple-600/5 blur-3xl" />
        <div className="absolute -right-1/4 bottom-1/4 h-125 w-125 rounded-full bg-cyan-600/5 blur-3xl" />
      </div>

      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-xl"
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 md:px-8">
          <motion.button
            onClick={() => router.push("/#projects")}
            whileHover={{ x: -4 }}
            className="inline-flex items-center gap-2 text-sm font-medium text-foreground/70 transition-colors hover:text-primary"
          >
            <FiArrowLeft size={18} />
            Back to Projects
          </motion.button>

          <div className="flex items-center gap-3">
            {project.liveUrl && (
              <motion.a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex h-10 items-center gap-2 rounded-lg bg-primary px-4 text-sm font-medium text-white transition-all hover:opacity-90"
              >
                <FiExternalLink size={15} />
                Live Demo
              </motion.a>
            )}

            {project.githubUrl && (
              <motion.a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex h-10 items-center gap-2 rounded-lg border border-border px-4 text-sm font-medium text-foreground/80 transition-all hover:border-primary hover:text-primary"
              >
                <FiGithub size={15} />
                Source Code
              </motion.a>
            )}
          </div>
        </div>
      </motion.div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 py-8 md:px-8 md:py-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-10 flex flex-col gap-6"
        >
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex h-8 items-center rounded-full border border-primary/20 bg-primary/10 px-4 text-xs font-medium text-primary">
              {project.category}
            </span>
            <span className="inline-flex h-8 items-center rounded-full border border-border bg-card/50 px-4 text-xs font-medium text-foreground/60">
              {project.year}
            </span>
            {project.featured && (
              <span className="inline-flex h-8 items-center gap-1.5 rounded-full bg-primary px-4 text-xs font-bold text-white">
                Featured
              </span>
            )}
          </div>

          <h1 className="text-3xl font-bold leading-tight text-foreground md:text-5xl">
            {project.title}
          </h1>

          <div className="flex flex-wrap gap-6">
            <div className="inline-flex items-center gap-2 text-sm text-foreground/60">
              <FiUser size={15} className="text-primary/70" />
              {project.role}
            </div>
            <div className="inline-flex items-center gap-2 text-sm text-foreground/60">
              <FiClock size={15} className="text-primary/70" />
              {project.duration}
            </div>
            <div className="inline-flex items-center gap-2 text-sm text-foreground/60">
              <FiCalendar size={15} className="text-primary/70" />
              {project.year}
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-12"
        >
          <div
            className="group relative w-full overflow-hidden rounded-2xl border border-border bg-card"
            style={{ aspectRatio: "16/9" }}
          >
            <AnimatePresence mode="wait">
              {allImages.length > 0 && allImages[activeImage] ? (
                <motion.div
                  key={activeImage}
                  initial={{ opacity: 0, scale: 1.02 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.4 }}
                  className="absolute inset-0"
                >
                  <Image
                    src={allImages[activeImage]}
                    alt={`${project.title} - Screenshot ${activeImage + 1}`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 668px) 100vw, 1200px"
                    priority
                  />
                </motion.div>
              ) : (
                <motion.div
                  key="placeholder"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="absolute inset-0 flex items-center justify-center bg-linear-to-br from-purple-500/10 to-cyan-500/10"
                >
                  <span className="text-7xl">🚀</span>
                </motion.div>
              )}
            </AnimatePresence>

            {allImages.length > 1 && (
              <>
                <button
                  onClick={prevImage}
                  className="absolute left-4 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-background/70 text-foreground/70 opacity-0 backdrop-blur-sm transition-all duration-300 hover:bg-background hover:text-primary group-hover:opacity-100"
                  aria-label="Previous image"
                >
                  <FiChevronLeft size={20} />
                </button>
                <button
                  onClick={nextImage}
                  className="absolute right-4 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-background/70 text-foreground/70 opacity-0 backdrop-blur-sm transition-all duration-300 hover:bg-background hover:text-primary group-hover:opacity-100"
                  aria-label="Next image"
                >
                  <FiChevronRight size={20} />
                </button>
              </>
            )}

            {allImages.length > 1 && (
              <div className="absolute bottom-4 left-1/2 z-10 -translate-x-1/2 rounded-full bg-background/70 px-4 py-1.5 text-xs font-medium text-foreground/70 backdrop-blur-sm">
                {activeImage + 1} / {allImages.length}
              </div>
            )}
          </div>

          {allImages.length > 1 && (
            <div className="mt-4 flex gap-3 overflow-x-auto pb-2">
              {allImages.map((img, index) => (
                <button
                  key={index}
                  onClick={() => setActiveImage(index)}
                  className={`relative h-16 w-24 shrink-0 overflow-hidden rounded-xl border-2 transition-all duration-300 md:h-20 md:w-32 ${
                    activeImage === index
                      ? "border-primary shadow-lg shadow-primary/20"
                      : "border-border opacity-60 hover:opacity-100"
                  }`}
                >
                  <Image
                    src={img}
                    alt={`Thumbnail ${index + 1}`}
                    fill
                    className="object-cover"
                    sizes="128px"
                  />
                </button>
              ))}
            </div>
          )}
        </motion.div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-3 lg:gap-14">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col gap-8 lg:col-span-2"
          >
            <div className="flex flex-col gap-4">
              <h2 className="text-2xl font-bold text-foreground">
                About This Project
              </h2>
              <p className="text-base leading-relaxed text-foreground/70">
                {project.longDescription}
              </p>
            </div>

            {project.highlights && project.highlights.length > 0 && (
              <div className="flex flex-col gap-4">
                <h2 className="text-2xl font-bold text-foreground">
                  Key Highlights
                </h2>
                <div className="flex flex-col gap-3">
                  {project.highlights.map((highlight, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4 + i * 0.1 }}
                      className="flex items-start gap-3 rounded-xl border border-border bg-card/30 px-5 py-4 transition-colors hover:border-primary/30"
                    >
                      <FiCheckCircle
                        size={18}
                        className="mt-0.5 shrink-0 text-primary"
                      />
                      <span className="text-sm leading-relaxed text-foreground/80">
                        {highlight}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col gap-6"
          >
            <div className="rounded-2xl border border-border bg-card/50 p-6">
              <h3 className="mb-5 text-lg font-bold text-foreground">
                Project Info
              </h3>
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between border-b border-border pb-3">
                  <span className="text-sm text-foreground/60">Role</span>
                  <span className="text-sm font-medium text-foreground">
                    {project.role}
                  </span>
                </div>
                <div className="flex items-center justify-between border-b border-border pb-3">
                  <span className="text-sm text-foreground/60">Duration</span>
                  <span className="text-sm font-medium text-foreground">
                    {project.duration}
                  </span>
                </div>
                <div className="flex items-center justify-between border-b border-border pb-3">
                  <span className="text-sm text-foreground/60">Year</span>
                  <span className="text-sm font-medium text-foreground">
                    {project.year}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-foreground/60">Category</span>
                  <span className="text-sm font-medium text-primary">
                    {project.category}
                  </span>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-border bg-card/50 p-6">
              <h3 className="mb-5 text-lg font-bold text-foreground">
                Tech Stack
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex h-8 items-center rounded-full border border-primary/20 bg-primary/10 px-4 text-xs font-medium text-primary transition-all hover:bg-primary/20"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-3">
              {project.liveUrl && (
                <motion.a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-600 text-sm font-semibold text-white shadow-lg shadow-purple-500/25 transition-all hover:shadow-xl"
                >
                  <FiExternalLink size={16} />
                  View Live Demo
                </motion.a>
              )}

              {project.githubUrl && (
                <motion.a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl border border-border text-sm font-semibold text-foreground/80 transition-all hover:border-primary hover:text-primary"
                >
                  <FiGithub size={16} />
                  View Source Code
                </motion.a>
              )}
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-20 flex flex-col gap-8"
        >
          <h2 className="text-center text-2xl font-bold text-foreground">
            Other{" "}
            <span className="bg-linear-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
              Projects
            </span>
          </h2>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {allProjects
              .filter((p) => p.id !== project.id)
              .slice(0, 3)
              .map((p) => (
                <motion.a
                  key={p.id}
                  href={`/projects/${p.id}`}
                  whileHover={{ y: -4 }}
                  className="group overflow-hidden rounded-2xl border border-border bg-card/50 transition-all duration-300 hover:border-primary/40"
                >
                  <div className="relative h-40 overflow-hidden bg-card">
                    {p.image ? (
                      <Image
                        src={p.image}
                        alt={p.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                        sizes="400px"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-linear-to-br from-purple-500/10 to-cyan-500/10">
                        <span className="text-4xl">🚀</span>
                      </div>
                    )}
                  </div>
                  <div className="p-5">
                    <h3 className="mb-2 font-bold text-foreground transition-colors group-hover:text-primary">
                      {p.title}
                    </h3>
                    <p className="line-clamp-2 text-sm text-foreground/60">
                      {p.description}
                    </p>
                  </div>
                </motion.a>
              ))}
          </div>
        </motion.div>
      </div>

      {/* <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md"
            onClick={() => setLightboxOpen(false)}
          >
            <button
              onClick={() => setLightboxOpen(false)}
              className="absolute right-6 top-6 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
              aria-label="Close lightbox"
            >
              <FiX size={24} />
            </button>

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative mx-4 h-[80vh] w-full max-w-5xl"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={allImages[activeImage]}
                alt={`${project.title} - Full size`}
                fill
                className="rounded-2xl object-contain"
                sizes="100vw"
              />
            </motion.div>

            {allImages.length > 1 && (
              <>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    prevImage();
                  }}
                  className="absolute left-6 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
                >
                  <FiChevronLeft size={24} />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    nextImage();
                  }}
                  className="absolute right-6 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
                >
                  <FiChevronRight size={24} />
                </button>
              </>
            )}

            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 rounded-full bg-white/10 px-6 py-2 text-sm text-white backdrop-blur-sm">
              {activeImage + 1} / {allImages.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence> */}
    </div>
  );
}
