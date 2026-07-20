"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";

interface MagicBentoItem {
  id: string;
  content: React.ReactNode;
  className?: string;
  colSpan?: number;
  rowSpan?: number;
}

interface MagicBentoProps {
  items: MagicBentoItem[];
  className?: string;
}

export default function MagicBento({ items, className }: MagicBentoProps) {
  return (
    <div
      className={cn(
        "grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4",
        className
      )}
    >
      {items.map((item, i) => (
        <motion.div
          key={item.id}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ delay: i * 0.1, duration: 0.5, ease: "easeOut" }}
          className={cn(
            "rounded-2xl bg-zinc-900/50 border border-zinc-800 p-6",
            item.colSpan === 2 && "md:col-span-2",
            item.colSpan === 3 && "md:col-span-3",
            item.rowSpan === 2 && "row-span-2",
            item.className
          )}
        >
          {item.content}
        </motion.div>
      ))}
    </div>
  );
}
