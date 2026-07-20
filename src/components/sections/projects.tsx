"use client";

import { motion } from "motion/react";
import MagicBento from "@/components/reactbits/magic-bento";
import BorderGlow from "@/components/reactbits/border-glow";
import { cn } from "@/lib/utils";

const comingSoonItems = [
  {
    id: "project-1",
    title: "First Project",
    description: "Something amazing is brewing. Stay tuned for the reveal.",
    gradient: "from-indigo-500/10 to-purple-500/10",
    accent: "#6366f1",
  },
  {
    id: "project-2",
    title: "Second Project",
    description: "Currently in the oven, baking to perfection.",
    gradient: "from-cyan-500/10 to-blue-500/10",
    accent: "#06b6d4",
  },
  {
    id: "project-3",
    title: "Third Project",
    description: "Building something cool with modern tech stacks.",
    gradient: "from-violet-500/10 to-pink-500/10",
    accent: "#8b5cf6",
  },
  {
    id: "project-4",
    title: "Fourth Project",
    description: "Ideas are being shaped into reality. Coming soon.",
    gradient: "from-emerald-500/10 to-teal-500/10",
    accent: "#10b981",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative py-32 px-6"
    >
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Projects
          </h2>
          <p className="text-zinc-400 max-w-lg mx-auto">
            A showcase of my work — currently under construction, but big things are coming.
          </p>
        </motion.div>

        <MagicBento
          items={comingSoonItems.map((item, i) => ({
            id: item.id,
            colSpan: i === 0 ? 2 : 1,
            content: (
              <BorderGlow color={item.accent}>
                <div className="flex flex-col items-center text-center">
                  <div
                    className={cn(
                      "w-16 h-16 rounded-2xl bg-gradient-to-br flex items-center justify-center mb-4",
                      item.gradient
                    )}
                  >
                    <span className="text-2xl font-bold text-zinc-500">?</span>
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-zinc-400">{item.description}</p>
                  <span className="mt-4 text-xs text-zinc-600 font-mono tracking-wider uppercase">
                    Coming Soon
                  </span>
                </div>
              </BorderGlow>
            ),
          }))}
        />
      </div>
    </section>
  );
}
