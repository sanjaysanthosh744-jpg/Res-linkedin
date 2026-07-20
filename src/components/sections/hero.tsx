"use client";

import { motion } from "motion/react";
import DotField from "@/components/reactbits/dot-field";
import ShinyText from "@/components/reactbits/shiny-text";
import TiltedCard from "@/components/reactbits/tilted-card";
import SpecularButton from "@/components/reactbits/specular-button";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <DotField
        dotColor="rgba(99, 102, 241, 0.08)"
        dotSize={1.8}
        spacing={45}
      />

      <div className="relative z-10 container mx-auto px-6 flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
        <div className="flex-1 text-center lg:text-left">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-indigo-400 font-mono text-sm tracking-widest mb-4"
          >
            HELLO, I&apos;M
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-4"
          >
            <ShinyText
              text="M.Sanjay"
              speed={4}
              shimmerColor="rgba(99, 102, 241, 0.4)"
            />
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-lg sm:text-xl text-zinc-400 mb-8 max-w-2xl mx-auto lg:mx-0"
          >
            3rd Year CSE Student @ University &bull; Specializing in Full-Stack
            Development (React/Next.js), C++, Python, and Systems Programming.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="flex flex-wrap gap-4 justify-center lg:justify-start"
          >
            <SpecularButton
              size="lg"
              radius={14}
              tint="#6366f1"
              tintOpacity={0.15}
              textColor="#f5f5f5"
              lineColor="#818cf8"
              baseColor="#312e81"
              intensity={1.2}
              followMouse={true}
              autoAnimate={true}
              className="min-w-[160px]"
              onClick={() =>
                document
                  .getElementById("projects")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              View Projects
            </SpecularButton>

            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block"
            >
              <SpecularButton
                size="lg"
                radius={14}
                tint="#ffffff"
                tintOpacity={0.05}
                textColor="#a1a1aa"
                lineColor="#a1a1aa"
                baseColor="#27272a"
                intensity={0.8}
                followMouse={true}
                autoAnimate={false}
                className="min-w-[190px]"
              >
                Download Resume
              </SpecularButton>
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex-shrink-0"
        >
          <TiltedCard
            imageSrc="/sanjay-avatar.png"
            altText="M.Sanjay"
            captionText="M.Sanjay"
            containerHeight="350px"
            containerWidth="300px"
            imageHeight="350px"
            imageWidth="300px"
            scaleOnHover={1.05}
            rotateAmplitude={12}
          />
        </motion.div>
      </div>
    </section>
  );
}
