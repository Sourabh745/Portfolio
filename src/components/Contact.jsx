"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import toast from "react-hot-toast";
import {
  FiSend,
  FiUser,
  FiMail,
  FiMessageSquare,
  FiGithub,
  FiLinkedin,
  FiArrowRight,
} from "react-icons/fi";

const contactInfo = [
  {
    icon: <FiMail className="text-primary" size={22} />,
    label: "Email",
    value: "thapliyalsourabh5@gmail.com",
    href: "mailto:thapliyalsourabh5@gmail.com",
  },
  {
    icon: <FiGithub className="text-primary" size={22} />,
    label: "GitHub",
    value: "github.com/Sourabh745",
    href: "https://github.com/Sourabh745",
  },
  {
    icon: <FiLinkedin className="text-primary" size={22} />,
    label: "LinkedIn",
    value: "linkedin.com/in/yourusername",
    href: "https://linkedin.com/in/yourusername",
  },
];

export default function Contact() {
  const formRef = useRef(null);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    from_name: "",
    from_email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.from_name || !formData.from_email || !formData.message) {
      toast.error("Please fill in all fields!");
      return;
    }

    setLoading(true);

    try {
      await emailjs.sendForm(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID,
        formRef.current,
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY
      );

      toast.success("Message sent successfully! I'll reply soon 🚀");

      setFormData({
        from_name: "",
        from_email: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      console.error("EmailJS Error:", error);
      toast.error("Failed to send. Please try again or email me directly.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-6 py-24 text-foreground md:px-12 lg:px-20"
    >
      <div className="pointer-events-none absolute bottom-0 left-1/4 h-96 w-96 rounded-full bg-purple-600/5 blur-3xl" />
      <div className="pointer-events-none absolute right-0 top-1/3 h-72 w-72 rounded-full bg-cyan-600/5 blur-3xl" />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col gap-14">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center gap-4 text-center"
        >
          <span className="inline-block text-sm font-medium uppercase tracking-widest text-primary">
            Let&apos;s Talk
          </span>

          <h2 className="text-4xl font-bold text-foreground md:text-5xl">
            Get In{" "}
            <span className="bg-linear-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
              Touch
            </span>
          </h2>

          <p className="max-w-xl text-base text-foreground/70">
            Have a project in mind or want to collaborate? I&apos;d love to
            hear from you. Send me a message!
          </p>

          <div className="h-1 w-20 rounded-full bg-linear-to-r from-purple-500 to-cyan-500" />
        </motion.div>

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-5 lg:gap-16">

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-6 lg:col-span-2"
          >
            <div className="flex flex-col gap-3">
              <h3 className="text-2xl font-bold text-foreground md:text-3xl">
                Let&apos;s work together!
              </h3>
              <p className="text-base leading-relaxed text-foreground/70">
                I&apos;m currently open to new opportunities — freelance,
                part-time or full-time roles. Feel free to reach out!
              </p>
            </div>

            <div className="flex flex-col gap-4">
              {contactInfo.map((info, index) => (
                <motion.a
                  key={index}
                  href={info.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ x: 5 }}
                  className="group flex items-center gap-5 rounded-xl border border-border bg-card/50 p-5 transition-all duration-300 hover:border-primary/40"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 transition-colors group-hover:bg-primary/20">
                    {info.icon}
                  </div>

                  <div className="flex min-w-0 flex-col gap-0.5">
                    <p className="text-xs font-medium uppercase tracking-wider text-foreground/50">
                      {info.label}
                    </p>
                    <p className="truncate text-sm font-medium text-foreground transition-colors group-hover:text-primary">
                      {info.value}
                    </p>
                  </div>

                  <FiArrowRight
                    size={16}
                    className="ml-auto shrink-0 text-foreground/30 transition-all duration-200 group-hover:translate-x-1 group-hover:text-primary"
                  />
                </motion.a>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="flex items-center gap-4 rounded-xl border border-green-500/20 bg-green-500/10 p-5"
            >
              <div className="h-3.5 w-3.5 shrink-0 animate-pulse rounded-full bg-green-400" />
              <div className="flex flex-col gap-0.5">
                <p className="text-sm font-semibold text-green-400">
                  Available for new projects
                </p>
                <p className="text-xs text-green-400/60">
                  Typically respond within 24 hours
                </p>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3"
          >
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              className="rounded-2xl border border-border bg-card/50 backdrop-blur-sm"
            >
              <div className="flex flex-col gap-6 p-6 md:p-8 lg:p-10">

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  <div className="flex flex-col gap-3">
                    <label className="inline-flex items-center gap-2 text-sm font-medium text-foreground/80">
                      <FiUser size={15} className="text-primary/70" />
                      Full Name{" "}
                      <span className="text-primary">*</span>
                    </label>
                    <input
                      type="text"
                      name="from_name"
                      value={formData.from_name}
                      onChange={handleChange}
                      required
                      placeholder="John Doe"
                      className="w-full min-h-12 rounded-lg border border-border bg-background/60 px-5 py-4 text-sm text-foreground outline-none placeholder:text-foreground/30 transition-all duration-200 focus:border-primary focus:ring-2 focus:ring-primary/20"
                    />
                  </div>

                  <div className="flex flex-col gap-3">
                    <label className="inline-flex items-center gap-2 text-sm font-medium text-foreground/80">
                      <FiMail size={15} className="text-primary/70" />
                      Email Address{" "}
                      <span className="text-primary">*</span>
                    </label>
                    <input
                      type="email"
                      name="from_email"
                      value={formData.from_email}
                      onChange={handleChange}
                      required
                      placeholder="john@example.com"
                      className="w-full min-h-12 rounded-lg border border-border bg-background/60 px-5 py-4 text-sm text-foreground outline-none placeholder:text-foreground/30 transition-all duration-200 focus:border-primary focus:ring-2 focus:ring-primary/20"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-3">
                  <label className="inline-flex items-center gap-2 text-sm font-medium text-foreground/80">
                    <FiMessageSquare size={15} className="text-primary/70" />
                    Subject
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Project Collaboration / Job Opportunity"
                    className="w-full min-h-12 rounded-lg border border-border bg-background/60 px-5 py-4 text-sm text-foreground outline-none placeholder:text-foreground/30 transition-all duration-200 focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                </div>

                <div className="flex flex-col gap-3">
                  <label className="inline-flex items-center gap-2 text-sm font-medium text-foreground/80">
                    <FiMessageSquare size={15} className="text-primary/70" />
                    Message <span className="text-primary">*</span>
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    placeholder="Tell me about your project, timeline and budget..."
                    className="w-full rounded-xl border border-border bg-background/60 px-5 py-4 text-sm leading-relaxed text-foreground outline-none placeholder:text-foreground/30 transition-all duration-200 focus:border-primary focus:ring-2 focus:ring-primary/20 resize-none"
                  />
                </div>

                <motion.button
                  type="submit"
                  disabled={loading}
                  whileHover={{ scale: loading ? 1 : 1.02 }}
                  whileTap={{ scale: loading ? 1 : 0.98 }}
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-3 rounded-xl bg-linear-to-r from-purple-600 to-cyan-600 px-6 py-4 text-sm font-semibold text-white shadow-lg shadow-purple-500/25 transition-all duration-300 hover:from-purple-700 hover:to-cyan-700 hover:shadow-xl hover:shadow-purple-500/30 disabled:cursor-not-allowed disabled:opacity-60 min-h-14"
                >
                  {loading ? (
                    <>
                      <div className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <FiSend size={16} />
                      <span>Send Message</span>
                    </>
                  )}
                </motion.button>

                <p className="text-center text-xs text-foreground/40">
                Your information is secure and will never be shared
                </p>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}