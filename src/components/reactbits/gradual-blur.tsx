"use client";

import { cn } from "@/lib/utils";

interface GradualBlurProps {
  position?: "top" | "bottom" | "left" | "right";
  strength?: number;
  height?: string;
  divCount?: number;
  className?: string;
}

export default function GradualBlur({
  position = "bottom",
  strength = 2,
  height = "6rem",
  divCount = 5,
  className,
}: GradualBlurProps) {
  const isVertical = position === "top" || position === "bottom";
  const direction = {
    top: "to top",
    bottom: "to bottom",
    left: "to left",
    right: "to right",
  }[position];

  return (
    <div
      className={cn(
        "absolute pointer-events-none z-10",
        isVertical ? "left-0 right-0" : "top-0 bottom-0",
        position === "top" && "top-0",
        position === "bottom" && "bottom-0",
        position === "left" && "left-0",
        position === "right" && "right-0",
        className
      )}
      style={{
        [isVertical ? "height" : "width"]: height,
        maskImage: `linear-gradient(${direction}, transparent 0%, black 100%)`,
        WebkitMaskImage: `linear-gradient(${direction}, transparent 0%, black 100%)`,
        backdropFilter: `blur(${strength}rem)`,
        WebkitBackdropFilter: `blur(${strength}rem)`,
      }}
    />
  );
}
