"use client";

import { cn } from "@/lib/utils";

interface ShinyTextProps {
  text: string;
  disabled?: boolean;
  speed?: number;
  shimmerColor?: string;
  className?: string;
}

export default function ShinyText({
  text,
  disabled = false,
  speed = 5,
  shimmerColor = "rgba(255,255,255,0.6)",
  className,
}: ShinyTextProps) {
  return (
    <span
      className={cn(
        "inline-block bg-[length:200%_100%] bg-clip-text text-transparent",
        disabled ? "bg-none" : "animate-shimmer",
        className
      )}
      style={{
        backgroundImage: `linear-gradient(120deg, transparent 0%, ${shimmerColor} 30%, transparent 60%)`,
        animationDuration: `${speed}s`,
      }}
    >
      {text}
    </span>
  );
}
