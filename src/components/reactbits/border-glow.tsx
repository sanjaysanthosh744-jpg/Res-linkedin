"use client";

import { cn } from "@/lib/utils";

interface BorderGlowProps {
  children: React.ReactNode;
  className?: string;
  color?: string;
}

export default function BorderGlow({
  children,
  className,
  color = "#6366f1",
}: BorderGlowProps) {
  return (
    <div
      className={cn(
        "relative rounded-2xl p-[1px] overflow-hidden group",
        className
      )}
      style={{
        background: `linear-gradient(135deg, rgba(24,24,27,1) 0%, rgba(9,9,11,1) 100%)`,
        boxShadow: `0 0 0 1px rgba(255,255,255,0.05)`,
      }}
    >
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"
        style={{
          background: `linear-gradient(135deg, transparent 0%, ${color}40 50%, transparent 100%)`,
        }}
      />
      <div
        className="relative rounded-2xl p-6 h-full"
        style={{ background: "rgb(9,9,11)" }}
      >
        {children}
      </div>
    </div>
  );
}
