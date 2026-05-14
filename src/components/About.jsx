"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { FiDownload, FiMapPin, FiMail, FiCalendar } from "react-icons/fi";

const personalInfo = [
  {
    icon: <FiMapPin className="text-primary" size={18} />,
    label: "Location",
    value: "Chandigarh, India",
  },
  {
    icon: <FiMail className="text-primary" size={18} />,
    label: "Email",
    value: "thapliyalsourabh5@gmail.com",
  },
  {
    icon: <FiCalendar className="text-primary" size={18} />,
    label: "Experience",
    value: "1+ Years",
  },
];

const stats = [
  { number: "8+", label: "Projects Completed" },
  { number: "1+", label: "Years Experience" },
  { number: "3+", label: "Open Source" },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative min-h-screen flex items-center justify-center overflow-hidden px-4 pt-24 bg-background text-foreground"
    >
      <div className="absolute left-1/4 top-1/2 h-96 w-96 rounded-full bg-purple-600/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 h-72 w-72 rounded-full bg-cyan-600/5 blur-3xl pointer-events-none" />

      <div className="relative z-10 mx-auto flex max-w-6xl flex-col gap-20">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <span className="mb-3 inline-block text-sm font-medium uppercase tracking-widest text-primary">
            Get To Know Me
          </span>
          <h2 className="mb-4 text-4xl font-bold md:text-5xl text-foreground">
            About{" "}
            <span className="bg-linear-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
              Me
            </span>
          </h2>
          <div className="mx-auto h-1 w-20 rounded-full bg-linear-to-r from-purple-500 to-cyan-500" />
        </motion.div>

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">

          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex justify-center"
          >
            <div className="relative">
              <div className="absolute inset-0 scale-110 rounded-full bg-linear-to-r from-purple-500 to-cyan-500 opacity-30 blur-lg" />

              <div className="relative h-64 w-64 rounded-full bg-linear-to-r from-purple-500 to-cyan-500 p-1.5 md:h-80 md:w-80">
                <div className="h-full w-full overflow-hidden rounded-full bg-card">
                  <Image
                    src="/images/profile.jpg"
                    alt="Sourabh Thapliyal - Developer"
                    width={320}
                    height={320}
                    className="h-full w-full rounded-full object-cover transition-transform duration-500 hover:scale-105"
                    priority
                  />
                </div>
              </div>

              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -right-3 -top-3 inline-flex min-w-25 items-center justify-center rounded-full bg-primary px-4 py-2 text-center text-xs font-bold text-white shadow-lg shadow-purple-500/30"
              >
                Available
              </motion.div>

              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: 1 }}
                className="absolute -bottom-3 -left-3 inline-flex items-center justify-center rounded-full border border-primary/50 bg-card px-4 py-2 text-xs font-bold text-foreground shadow-lg"
              >
                Full Stack Dev
              </motion.div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex flex-col gap-6"
          >
            <h3 className="text-2xl font-bold text-foreground md:text-3xl">
              Full Stack Developer & Problem Solver 🚀
            </h3>

            <div className="flex flex-col gap-4">
              <p className="text-base leading-relaxed text-foreground/70">
                Hey! I'm{" "}
                <span className="font-semibold text-primary">
                  Sourabh Thapliyal
                </span>
                , a passionate Full Stack Developer with{" "}
                <span className="font-semibold text-primary">
                  1+ years of experience
                </span>{" "}
                building modern web applications. I specialize in React,
                Next.js, and cloud technologies.
              </p>

              <p className="text-base leading-relaxed text-foreground/70">
                I love turning complex problems into simple, beautiful and
                intuitive solutions. When I'm not coding, I'm exploring new
                technologies, contributing to open source, or sharing knowledge
                with the community.
              </p>
            </div>

            <div className="flex flex-col gap-3">
              {personalInfo.map((info, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="inline-flex items-center gap-3 rounded-xl border border-border bg-card/50 px-5 py-4 transition-colors duration-200 hover:border-primary/40"
                >
                  <span className="shrink-0">{info.icon}</span>
                  <span className="text-sm text-foreground/60">
                    {info.label}:
                  </span>
                  <span className="text-sm font-medium text-foreground">
                    {info.value}
                  </span>
                </motion.div>
              ))}
            </div>

            <div className="flex flex-col gap-4 pt-2 sm:flex-row">
              <motion.a
                href="/resume.pdf"
                download="SourabhThapliyal_Resume.pdf"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex min-w-50 items-center justify-center gap-2 rounded-xl bg-linear-to-r from-purple-600 to-cyan-600 px-8 py-4 font-semibold text-white shadow-lg shadow-purple-500/25 transition-all duration-300"
              >
                <FiDownload size={18} />
                Download Resume
              </motion.a>

              <motion.a
                href="#contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex min-w-50 items-center justify-center gap-2 rounded-xl border border-primary/50 px-8 py-4 font-semibold text-primary transition-all duration-300 hover:bg-primary/10"
              >
                Hire Me
              </motion.a>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05, y: -5 }}
              className="rounded-2xl border border-border bg-card/50 p-6 text-center transition-all duration-300 hover:border-primary/50 md:p-8"
            >
              <div className="mb-2 bg-linear-to-r from-purple-400 to-cyan-400 bg-clip-text text-3xl font-bold text-transparent md:text-4xl">
                {stat.number}
              </div>
              <div className="text-sm text-foreground/70">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}