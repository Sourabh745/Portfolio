"use client";

import { motion } from "framer-motion";
import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";

const socialLinks = [
  {
    icon: <FiGithub size={18} />,
    href: "https://github.com/Sourabh745",
    label: "GitHub",
  },
  {
    icon: <FiLinkedin size={18} />,
    href: "https://linkedin.com/in/yourusername",
    label: "LinkedIn",
  },
  {
    icon: <FiMail size={18} />,
    href: "mailto:thapliyalsourabh5@gmail.com",
    label: "Email",
  },
];

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Contact", href: "#contact" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-border bg-card/50">
      <div className="mx-auto w-full max-w-6xl px-6 py-12 md:px-12 md:py-16 lg:px-20">

        <div className="mb-10 flex flex-col items-center justify-between gap-10 md:flex-row md:items-start">

          <div className="flex max-w-sm flex-col items-center gap-4 md:items-start">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="text-2xl font-bold"
            >
              <span className="bg-linear-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
                SourabhThapliyal
              </span>
              <span className="text-foreground/60">.dev</span>
            </motion.div>
            <p className="text-center text-sm leading-relaxed text-foreground/50 md:text-left">
              Full Stack Developer passionate about building modern, scalable
              web applications with great user experiences.
            </p>
          </div>

          <div className="flex flex-col items-center gap-4 md:items-start">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-foreground">
              Quick Links
            </h4>
            <div className="flex flex-wrap justify-center gap-x-6 gap-y-3 md:justify-start">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-sm text-foreground/50 transition-colors duration-200 hover:text-primary"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          <div className="flex flex-col items-center gap-4 md:items-end">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-foreground">
              Connect
            </h4>
            <div className="flex items-center gap-3">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -3, scale: 1.1 }}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-card/50 text-foreground/50 transition-all duration-200 hover:border-primary/50 hover:text-primary"
                  aria-label={social.label}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        <div className="mb-8 h-px w-full bg-linear-to-r from-transparent via-border to-transparent" />

        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <p className="text-center text-xs text-foreground/40 md:text-left">
            © {currentYear} Sourabh Thapliyal. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}