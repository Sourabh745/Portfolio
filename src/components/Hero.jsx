"use client";

import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden px-4 pt-24 bg-background text-foreground"
    >
      <div className="absolute inset-0 bg-linear-to-br from-purple-500/10 via-background to-cyan-500/10" />

      <div className="absolute top-20 left-10 h-72 w-72 rounded-full bg-purple-600/10 blur-3xl animate-pulse" />
      <div className="absolute bottom-20 right-10 h-72 w-72 rounded-full bg-cyan-600/10 blur-3xl animate-pulse" />

      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center gap-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex min-w-45 items-center justify-center rounded-full border border-primary/40 bg-primary/10 px-4 py-2 text-sm text-primary"
        >
          Available for work
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-4 text-5xl font-bold md:text-7xl"
        >
          Hi, I'm{" "}
          <span className="bg-linear-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
            Sourabh Thapliyal
          </span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mb-6 text-2xl text-foreground/70 md:text-3xl"
        >
          I'm a{" "}
          <TypeAnimation
            sequence={[
              "Frontend Developer",
              2000,
              "Full Stack Developer",
              2000,
              "React Developer",
              2000,
              "Next.js Developer",
              2000,
            ]}
            wrapper="span"
            repeat={Infinity}
            className="font-semibold text-primary"
          />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mx-auto mb-10 max-w-2xl text-lg leading-relaxed text-foreground/70"
        >
          I build beautiful, fast and scalable web applications using modern
          technologies. Passionate about creating great user experiences.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mb-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <motion.a
            href="#projects"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex min-w-45 items-center justify-center rounded-lg bg-primary px-8 py-4 font-medium text-white shadow-lg shadow-purple-500/25 transition-all duration-300 hover:opacity-90"
          >
            View My Work
          </motion.a>

          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex min-w-45 items-center justify-center rounded-lg border border-border px-8 py-4 font-medium text-foreground/80 transition-all duration-300 hover:border-primary hover:text-primary"
          >
            Contact Me
          </motion.a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1 }}
          className="flex items-center justify-center gap-4"
        >
          {[
            {
              icon: <FiGithub size={20} />,
              href: "https://github.com/Sourabh745",
              label: "GitHub",
            },
            {
              icon: <FiLinkedin size={20} />,
              href: "https://linkedin.com/in/yourusername",
              label: "LinkedIn",
            },
            {
              icon: <FiMail size={20} />,
              href: "mailto:your@email.com",
              label: "Email",
            },
          ].map((social) => (
            <motion.a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -4, scale: 1.05 }}
              className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-border bg-card text-foreground/70 transition-all duration-200 hover:border-primary hover:text-primary"
              aria-label={social.label}
            >
              {social.icon}
            </motion.a>
          ))}
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity, delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="flex h-10 w-6 justify-center rounded-full border-2 border-border pt-2">
          <div className="h-3 w-1 rounded-full bg-primary" />
        </div>
      </motion.div>
    </section>
  );
}