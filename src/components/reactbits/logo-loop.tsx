"use client";

import { useEffect, useRef } from "react";

interface LogoItem {
  node?: React.ReactNode;
  src?: string;
  alt?: string;
  href?: string;
}

interface LogoLoopProps {
  logos: LogoItem[];
  speed?: number;
  direction?: "left" | "right";
  className?: string;
}

export default function LogoLoop({
  logos,
  speed = 60,
  direction = "left",
  className,
}: LogoLoopProps) {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || logos.length === 0) return;

    let offset = 0;
    let rafId: number;
    const animate = () => {
      const dir = direction === "left" ? 1 : -1;
      offset += dir * speed * 0.016;
      track.style.transform = `translate3d(${-offset}px, 0, 0)`;

      const firstChild = track.firstElementChild as HTMLElement | null;
      if (firstChild && offset >= firstChild.offsetWidth + 32) {
        offset = 0;
        track.appendChild(firstChild);
      }
      rafId = requestAnimationFrame(animate);
    };
    rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, [logos, speed, direction]);

  return (
    <div className={`overflow-hidden ${className ?? ""}`}>
      <div ref={trackRef} className="flex gap-8 w-max">
        {logos.concat(logos).map((logo, i) => (
          <div
            key={i}
            className="flex-none flex items-center justify-center h-8 text-zinc-500"
          >
            {logo.src ? (
              <img src={logo.src} alt={logo.alt ?? ""} className="h-full w-auto object-contain" />
            ) : logo.node ? (
              <>{logo.node}</>
            ) : (
              <span className="text-lg font-semibold text-zinc-500">{logo.alt}</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
