"use client";

import { useMemo } from "react";
import { motion } from "motion/react";
import { ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";

interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  bullets: string[];
  tech: { label: string; color: string }[];
  githubUrl: string;
  liveUrl: string;
}

const projects: Project[] = [
  {
    id: "job-queue",
    title: "Distributed Background Job Queue",
    subtitle: "Async task processing with C++ & Redis",
    category: "Backend / Systems",
    bullets: [
      "Designed a REST API enqueue endpoint supporting configurable priority levels and job metadata, decoupled from worker execution via Redis-backed queues.",
      "Implemented a multi-threaded worker pool with configurable concurrency, automatic retries with exponential backoff, and a Dead-Letter Queue for permanently failed jobs.",
      "Integrated token-bucket rate limiting per client IP to prevent abuse, ensuring fair resource allocation under high load.",
    ],
    tech: [
      { label: "C++", color: "#8b5cf6" },
      { label: "Redis", color: "#ef4444" },
      { label: "PostgreSQL", color: "#3b82f6" },
      { label: "Docker", color: "#06b6d4" },
    ],
    githubUrl: "#",
    liveUrl: "#",
  },
  {
    id: "pr-reviewer",
    title: "AI PR Code Reviewer",
    subtitle: "Automated security & style review via GitHub Webhooks",
    category: "Dev Tool / GenAI",
    bullets: [
      "Built a GitHub App that triggers on PR open/sync events, fetches git diffs via the REST API, and analyzes changes with an LLM using engineered prompts.",
      "Detects security vulnerabilities, memory leaks, and formatting issues, posting structured inline comments on specific code lines rather than a generic summary.",
      "Reduced manual review overhead by highlighting high-risk changes first, with configurable severity thresholds per repository.",
    ],
    tech: [
      { label: "Python", color: "#f59e0b" },
      { label: "FastAPI", color: "#10b981" },
      { label: "LLM API", color: "#6366f1" },
      { label: "Docker", color: "#06b6d4" },
    ],
    githubUrl: "#",
    liveUrl: "#",
  },
  {
    id: "workspace",
    title: "Real-Time Collaborative Workspace",
    subtitle: "Live task management with WebSocket sync",
    category: "Real-Time Application",
    bullets: [
      "Built bi-directional real-time state sync across clients using WebSockets, enabling live task updates, comments, and cursor presence indicators.",
      "Implemented Role-Based Access Control with JWT authentication, scoping read/write permissions per workspace and per task.",
      "Applied optimistic UI updates with offline fallback — local mutations render instantly while queuing for server confirmation, reducing perceived latency.",
    ],
    tech: [
      { label: "Next.js", color: "#ec4899" },
      { label: "Socket.io", color: "#a855f7" },
      { label: "PostgreSQL", color: "#3b82f6" },
      { label: "Tailwind CSS", color: "#14b8a6" },
    ],
    githubUrl: "#",
    liveUrl: "#",
  },
];

interface ActionButtonProps {
  href: string;
  icon: React.ReactNode;
  label: string;
  pendingLabel: string;
}

function ActionButton({ href, icon, label, pendingLabel }: ActionButtonProps) {
  const isPending = href === "#";
  return (
    <span className="inline-flex">
      {isPending ? (
        <span className="flex items-center gap-1.5 text-sm text-zinc-600 cursor-not-allowed">
          {icon}
          {pendingLabel}
        </span>
      ) : (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 text-sm text-zinc-500 hover:text-indigo-400 transition-colors"
        >
          {icon}
          {label}
        </a>
      )}
    </span>
  );
}

const ProjectIcon = ({ id }: { id: string }) => {
  const icons: Record<string, string> = {
    "job-queue": "⚙",
    "pr-reviewer": "🤖",
    workspace: "🔄",
  };
  return <span className="text-xl">{icons[id] ?? "📁"}</span>;
};

export default function Projects() {
  return (
    <section id="projects" className="relative py-28 px-6">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Projects
          </h2>
          <p className="text-zinc-400 max-w-lg mx-auto">
            Production-grade systems I&apos;ve built — from distributed
            backends to AI-powered dev tools.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.12, duration: 0.5, ease: "easeOut" }}
              className="group relative rounded-2xl bg-zinc-900/50 border border-zinc-800 hover:border-indigo-500/50 transition-all duration-300 p-6 flex flex-col hover:-translate-y-1 hover:shadow-[0_0_30px_rgba(99,102,241,0.08)]"
            >
              <span
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(99,102,241,0.03) 0%, transparent 50%)",
                }}
              />

              <div className="flex items-center gap-3 mb-4 relative">
                <div className="w-10 h-10 rounded-xl bg-zinc-800/80 flex items-center justify-center">
                  <ProjectIcon id={project.id} />
                </div>
                <div className="flex-1 min-w-0">
                  <span className="inline-block px-2 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider text-indigo-300 bg-indigo-500/10 border border-indigo-500/20 mb-1.5">
                    {project.category}
                  </span>
                  <h3 className="text-base font-semibold text-white leading-tight">
                    {project.title}
                  </h3>
                  <p className="text-xs text-zinc-500 mt-0.5">
                    {project.subtitle}
                  </p>
                </div>
              </div>

              <ul className="space-y-2 mb-6 flex-1 relative">
                {project.bullets.map((bullet, j) => (
                  <li
                    key={j}
                    className="text-sm text-zinc-400 leading-relaxed pl-4 relative"
                  >
                    <span className="absolute left-0 top-[0.6em] w-1.5 h-1.5 rounded-full bg-zinc-700" />
                    {bullet}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2 mb-6 relative">
                {project.tech.map((t) => (
                  <span
                    key={t.label}
                    className="text-[11px] font-mono px-2.5 py-1 rounded-full border"
                    style={{
                      borderColor: `${t.color}33`,
                      color: t.color,
                      backgroundColor: `${t.color}11`,
                    }}
                  >
                    {t.label}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-4 pt-4 border-t border-zinc-800 relative">
                <ActionButton
                  href={project.githubUrl}
                  icon={
                    <svg
                      className="w-4 h-4"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                    </svg>
                  }
                  label="GitHub"
                  pendingLabel="Repo Pending"
                />
                <ActionButton
                  href={project.liveUrl}
                  icon={<ExternalLink className="w-4 h-4" />}
                  label="Live Demo"
                  pendingLabel="Demo Coming Soon"
                />
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
