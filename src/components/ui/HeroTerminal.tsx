"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { motion } from "motion/react";
import {
  Code2,
  Database,
  Server,
  Cpu,
  GitBranch,
  Terminal,
  Globe,
  Layers,
  Box,
  FileCode,
} from "lucide-react";

const lines = [
  { text: "const developer = {", color: "text-zinc-300", delay: 300 },
  { text: "  name: ", color: "text-zinc-300", delay: 200 },
  { text: "'M.Sanjay'", color: "text-emerald-400", delay: 200 },
  { text: ",", color: "text-zinc-500", delay: 100 },
  { text: "", color: "text-zinc-300", delay: 150 },
  { text: "  role: ", color: "text-zinc-300", delay: 200 },
  { text: "'3rd Year CSE Student'", color: "text-emerald-400", delay: 200 },
  { text: ",", color: "text-zinc-500", delay: 100 },
  { text: "", color: "text-zinc-300", delay: 150 },
  { text: "  status: ", color: "text-zinc-300", delay: 200 },
  { text: "'Open for Internships'", color: "text-cyan-400", delay: 250 },
  { text: ",", color: "text-zinc-500", delay: 100 },
  { text: "", color: "text-zinc-300", delay: 150 },
  { text: "  focus: [", color: "text-zinc-300", delay: 250 },
  { text: "'Full-Stack'", color: "text-amber-400", delay: 200 },
  { text: ", ", color: "text-zinc-500", delay: 80 },
  { text: "'C++'", color: "text-amber-400", delay: 200 },
  { text: ", ", color: "text-zinc-500", delay: 80 },
  { text: "'Systems'", color: "text-amber-400", delay: 200 },
  { text: "]", color: "text-zinc-500", delay: 100 },
  { text: ",", color: "text-zinc-500", delay: 100 },
  { text: "", color: "text-zinc-300", delay: 150 },
  { text: "  location: ", color: "text-zinc-300", delay: 200 },
  { text: "'India'", color: "text-emerald-400", delay: 200 },
  { text: "", color: "text-zinc-300", delay: 100 },
  { text: "};", color: "text-zinc-300", delay: 300 },
];

const badges = [
  { icon: Code2, label: "Next.js" },
  { icon: Database, label: "Python" },
  { icon: Cpu, label: "C++" },
  { icon: FileCode, label: "TypeScript" },
  { icon: Layers, label: "React" },
];

export default function HeroTerminal() {
  const [visibleChars, setVisibleChars] = useState(0);
  const [done, setDone] = useState(false);
  const [showCursor, setShowCursor] = useState(true);
  const startedRef = useRef(false);
  const fullText = useMemo(
    () => lines.map((l) => l.text).join(""),
    []
  );

  const startTyping = useCallback(() => {
    if (startedRef.current) return;
    startedRef.current = true;

    let charIndex = 0;
    let lineIdx = 0;
    let charInLine = 0;

    const typeNext = () => {
      if (lineIdx >= lines.length) {
        setDone(true);
        return;
      }

      const line = lines[lineIdx];
      if (charInLine < line.text.length) {
        charInLine++;
        charIndex++;
        setVisibleChars(charIndex);
        setTimeout(typeNext, 35 + Math.random() * 25);
      } else {
        lineIdx++;
        charInLine = 0;
        setVisibleChars(charIndex);
        setTimeout(typeNext, line.delay || 100);
      }
    };

    typeNext();
  }, []);

  useEffect(() => {
    const timer = setTimeout(startTyping, 600);
    return () => clearTimeout(timer);
  }, [startTyping]);

  useEffect(() => {
    if (!done) {
      const interval = setInterval(() => setShowCursor((c) => !c), 530);
      return () => clearInterval(interval);
    }
    setShowCursor(false);
  }, [done]);

  const renderedText = useMemo(() => {
    const result: { text: string; color: string }[] = [];
    let charCount = 0;
    for (const line of lines) {
      if (charCount + line.text.length <= visibleChars) {
        result.push({ text: line.text, color: line.color });
        charCount += line.text.length;
      } else {
        const remaining = visibleChars - charCount;
        if (remaining > 0) {
          result.push({
            text: line.text.slice(0, remaining),
            color: line.color,
          });
        }
        break;
      }
    }
    return result;
  }, [visibleChars]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.8, ease: "easeOut", delay: 0.5 }}
      className="w-full max-w-[420px] rounded-2xl border border-zinc-800/80 bg-zinc-950/80 backdrop-blur-xl shadow-xl hover:border-indigo-500/40 transition-all duration-500 group"
    >
      <div className="flex items-center justify-between px-4 py-3 border-b border-zinc-800/60">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-red-500/80" />
          <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
          <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
        </div>
        <span className="text-[11px] text-zinc-500 font-mono">
          sanjay.config.ts
        </span>
        <div className="flex items-center gap-1.5">
          <span className="relative flex h-2 w-2">
            {done && (
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            )}
            <span
              className={`relative inline-flex rounded-full h-2 w-2 ${done ? "bg-emerald-500" : "bg-zinc-600"}`}
            />
          </span>
          <span className="text-[10px] text-emerald-400 font-mono tracking-wider">
            READY
          </span>
        </div>
      </div>

      <div className="p-5 min-h-[260px]">
        <pre className="font-mono text-sm leading-7 whitespace-pre-wrap">
          <code>
            {renderedText.map((part, i) => (
              <span key={i} className={part.color}>
                {part.text}
              </span>
            ))}
            {!done && (
              <motion.span
                animate={{ opacity: showCursor ? 1 : 0 }}
                transition={{ duration: 0.1 }}
                className="inline-block w-[2px] h-4 bg-indigo-400 ml-0.5 align-middle"
              />
            )}
          </code>
        </pre>
      </div>

      <div className="px-4 py-3 border-t border-zinc-800/60 flex flex-wrap gap-2">
        {badges.map((badge) => (
          <span
            key={badge.label}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono text-zinc-400 bg-zinc-900/60 border border-zinc-800 hover:bg-zinc-800/80 hover:border-indigo-500/30 hover:text-zinc-200 hover:-translate-y-0.5 transition-all duration-300"
          >
            <badge.icon className="w-3 h-3" />
            {badge.label}
          </span>
        ))}
      </div>
    </motion.div>
  );
}
