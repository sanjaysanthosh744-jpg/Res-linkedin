"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Mail, Globe, Code2, Copy, Check } from "lucide-react";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    await navigator.clipboard.writeText("sanjaysanthosh744@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="relative py-32 px-6">
      <div className="container mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Get in Touch
          </h2>
          <p className="text-zinc-400 max-w-lg mx-auto">
            Have a question, idea, or want to collaborate? Reach out.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button
            onClick={copyEmail}
            className="group relative flex items-center gap-3 rounded-2xl bg-zinc-900/80 border border-zinc-800 px-6 py-4 text-zinc-300 hover:text-white hover:border-indigo-500/50 transition-all duration-300"
          >
            <Mail className="w-5 h-5 text-indigo-400" />
            <span className="text-sm font-mono">
              sanjaysanthosh744@gmail.com
            </span>
            {copied ? (
              <Check className="w-4 h-4 text-emerald-400" />
            ) : (
              <Copy className="w-4 h-4 text-zinc-500 group-hover:text-zinc-300 transition-colors" />
            )}
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex items-center justify-center gap-6 mt-8"
        >
          <a
            href="https://www.linkedin.com/in/sanjay-m-17277b320"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-zinc-900/80 border border-zinc-800 p-3 text-zinc-400 hover:text-indigo-400 hover:border-indigo-500/50 transition-all duration-300"
          >
            <Globe className="w-5 h-5" />
          </a>
          <a
            href="https://github.com/sanjaysanthosh744-jpg"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-zinc-900/80 border border-zinc-800 p-3 text-zinc-400 hover:text-indigo-400 hover:border-indigo-500/50 transition-all duration-300"
          >
            <Code2 className="w-5 h-5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
