"use client";

import { motion } from "motion/react";
import LogoLoop from "@/components/reactbits/logo-loop";
import {
  Code2,
  Database,
  Server,
  Cpu,
  FileCode,
  Component,
  Globe,
  GitBranch,
  Box,
  Layers,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface Skill {
  name: string;
  color: string;
  icon: LucideIcon;
}

const skills: Skill[] = [
  { name: "Python", color: "#6366f1", icon: Code2 },
  { name: "React", color: "#06b6d4", icon: Component },
  { name: "Next.js", color: "#ec4899", icon: Layers },
  { name: "C++", color: "#8b5cf6", icon: Cpu },
  { name: "TypeScript", color: "#3b82f6", icon: FileCode },
  { name: "Node.js", color: "#10b981", icon: Server },
  { name: "SQL", color: "#a855f7", icon: Database },
  { name: "Git", color: "#eab308", icon: GitBranch },
  { name: "Tailwind CSS", color: "#14b8a6", icon: Globe },
  { name: "Docker", color: "#06b6d4", icon: Box },
];

const skillLogos = skills.map((s) => ({
  node: (
    <span className="text-sm font-semibold text-zinc-400">{s.name}</span>
  ),
  alt: s.name,
}));

export default function Skills() {
  return (
    <section id="skills" className="relative py-28 px-6">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Skills
          </h2>
          <p className="text-zinc-400 max-w-lg mx-auto">
            Technologies and tools I work with.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 mb-20">
          {skills.map((skill, i) => {
            const Icon = skill.icon;
            return (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{
                  delay: i * 0.06,
                  duration: 0.5,
                  ease: "easeOut",
                }}
                className="group relative"
              >
                <div
                  className="absolute -inset-0.5 rounded-xl opacity-0 group-hover:opacity-100 blur transition duration-300"
                  style={{
                    background: `linear-gradient(to right, ${skill.color}44, ${skill.color}88)`,
                  }}
                />
                <div className="relative rounded-xl bg-zinc-900/60 border border-zinc-800 backdrop-blur-sm px-4 py-3.5 text-center flex flex-col items-center gap-2 group-hover:bg-zinc-800/80 group-hover:border-indigo-500/30 group-hover:-translate-y-0.5 transition-all duration-300">
                  <Icon
                    className="w-5 h-5"
                    style={{ color: skill.color }}
                  />
                  <span className="text-sm font-medium text-zinc-300">
                    {skill.name}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="border-t border-zinc-800 pt-12">
          <LogoLoop logos={skillLogos} speed={50} direction="left" />
        </div>
      </div>
    </section>
  );
}
