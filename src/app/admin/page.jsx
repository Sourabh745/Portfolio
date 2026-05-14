"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import {
  FiUser,
  FiBriefcase,
  FiCode,
  FiFolder,
  FiMail,
  FiArrowLeft,
  FiLogOut,
  FiEdit3,
} from "react-icons/fi";
import { useAuth } from "@/context/AuthProvider";

const adminSections = [
  {
    icon: <FiUser size={24} />,
    title: "Profile",
    description: "Edit your name, bio, profile image and social links",
    count: "1 section",
  },
  {
    icon: <FiCode size={24} />,
    title: "Skills",
    description: "Add, edit or remove skills and proficiency levels",
    count: "14 skills",
  },
  {
    icon: <FiFolder size={24} />,
    title: "Projects",
    description: "Manage your portfolio projects, links and images",
    count: "8 projects",
  },
  {
    icon: <FiBriefcase size={24} />,
    title: "Experience",
    description: "Update your work experience and education",
    count: "2 entries",
  },
  {
    icon: <FiMail size={24} />,
    title: "Messages",
    description: "View contact form submissions",
    count: "New",
  },
];

export default function AdminPage() {
  const { isLoggedIn, isLoading, logout } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !isLoggedIn) {
      router.push("/login");
    }
  }, [isLoggedIn, isLoading, router]);

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary/30 border-t-primary" />
      </div>
    );
  }

  if (!isLoggedIn) return null;

  return (
    <div className="min-h-screen bg-background px-4 py-8 text-foreground md:px-8">
      <div className="mx-auto max-w-5xl">

        <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col gap-2">
            <h1 className="text-3xl font-bold text-foreground md:text-4xl">
              Admin{" "}
              <span className="bg-linear-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
                Dashboard
              </span>
            </h1>
            <p className="text-foreground/60">
              Manage your portfolio content from here
            </p>
          </div>

          <motion.button
            onClick={logout}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex h-10 w-fit items-center gap-2 rounded-lg border border-red-500/50 px-4 text-sm font-medium text-red-400 transition-all duration-300 hover:bg-red-500/10"
          >
            <FiLogOut size={16} />
            Logout
          </motion.button>
        </div>

        <div className="mb-10 grid grid-cols-2 gap-4 md:grid-cols-4">
          {[
            { label: "Projects", value: "8" },
            { label: "Skills", value: "14" },
            { label: "Experience", value: "2" },
            { label: "Messages", value: "3" },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="rounded-xl border border-border bg-card/50 p-5 text-center"
            >
              <p className="text-2xl font-bold text-primary">{stat.value}</p>
              <p className="text-sm text-foreground/60">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {adminSections.map((section, index) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -4 }}
              className="group cursor-pointer rounded-2xl border border-border bg-card/50 p-6 transition-all duration-300 hover:border-primary/40"
            >
              <div className="mb-4 flex items-start justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary/20">
                  {section.icon}
                </div>
                <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                  {section.count}
                </span>
              </div>

              <h3 className="mb-2 text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                {section.title}
              </h3>

              <p className="mb-4 text-sm text-foreground/60">
                {section.description}
              </p>

              <div className="inline-flex items-center gap-2 text-sm font-medium text-primary opacity-0 transition-all duration-300 group-hover:opacity-100">
                <FiEdit3 size={14} />
                Edit Section
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}