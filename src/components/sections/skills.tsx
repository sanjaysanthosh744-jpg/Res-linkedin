"use client";

import { motion } from "motion/react";
import LogoLoop from "@/components/reactbits/logo-loop";

interface Skill {
  name: string;
  color: string;
}

const skills: Skill[] = [
  { name: "Python", color: "#6366f1" },
  { name: "React", color: "#06b6d4" },
  { name: "HTML/CSS", color: "#f97316" },
  { name: "C++", color: "#8b5cf6" },
  { name: "TypeScript", color: "#3b82f6" },
  { name: "Tailwind CSS", color: "#14b8a6" },
  { name: "Next.js", color: "#ec4899" },
  { name: "Node.js", color: "#10b981" },
  { name: "Git", color: "#eab308" },
  { name: "SQL", color: "#a855f7" },
];

const skillLogos = skills.map((s) => ({
  node: <span className="text-sm font-semibold text-zinc-400">{s.name}</span>,
  alt: s.name,
}));

export default function Skills() {
  return (
    <section id="skills" className="relative py-32 px-6">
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
          {skills.map((skill, i) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ delay: i * 0.06, duration: 0.5, ease: "easeOut" }}
              className="group relative"
            >
              <div
                className="absolute -inset-0.5 rounded-xl opacity-0 group-hover:opacity-100 blur transition duration-300"
                style={{
                  background: `linear-gradient(to right, ${skill.color}44, ${skill.color}88)`,
                }}
              />
              <div className="relative rounded-xl bg-zinc-900/80 border border-zinc-800 px-4 py-3 text-center">
                <span className="text-sm font-medium text-zinc-300">
                  {skill.name}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="border-t border-zinc-800 pt-12">
          <LogoLoop logos={skillLogos} speed={50} direction="left" />
        </div>
      </div>
    </section>
  );
}
