"use client";

import type React from "react";

export interface LogoMarqueeProps {
  title?: string;
  description?: string;
  speed?: "slow" | "normal" | "fast";
  direction?: "left" | "right";
  pauseOnHover?: boolean;
}

const STACK_ITEMS = [
  { name: "Kotlin Native", tag: "ANDROID" },
  { name: "Jetpack Compose", tag: "60 FPS UI" },
  { name: "Flutter + Skia", tag: "ENGINE" },
  { name: "React Native", tag: "TURBOMODULES" },
  { name: "Stockfish C++", tag: "OFFLINE AI" },
  { name: "Room / SQLite", tag: "LOCAL DB" },
  { name: "Android 15", tag: "API 35" },
  { name: "Google Play", tag: "D-U-N-S VERIFIED" },
];

const SPEED_MAP = {
  slow: "60s",
  normal: "40s",
  fast: "20s",
};

export function LogoMarquee({
  title = "Built with privacy-first mobile architecture",
  description = "Native Android toolchains, zero-telemetry storage, and verified Google Play compliance",
  speed = "normal",
  direction = "left",
  pauseOnHover = true,
}: LogoMarqueeProps) {
  const animationDuration = SPEED_MAP[speed];
  const animationDirection = direction === "right" ? "reverse" : "normal";

  return (
    <section className="overflow-hidden bg-white pt-8 pb-20 text-gray-900 lg:pb-32 dark:bg-black dark:text-white">
      <style>
        {`
          @keyframes marquee-scroll {
            from {
              transform: translateX(0);
            }
            to {
              transform: translateX(-50%);
            }
          }
          .marquee-track {
            animation: marquee-scroll var(--marquee-duration, 40s) linear infinite;
            animation-direction: var(--marquee-direction, normal);
          }
          .marquee-container:hover .marquee-track {
            animation-play-state: var(--marquee-pause-on-hover, running);
          }
          @media (prefers-reduced-motion: reduce) {
            .marquee-track {
              animation: none;
            }
          }
        `}
      </style>
      <div className="mx-auto max-w-7xl px-6 lg:px-16">
        <div className="mb-12 text-center">
          <h2 className="mb-3 text-xl font-bold tracking-tight text-gray-900 lg:text-3xl dark:text-white">
            {title}
          </h2>
          <p className="text-sm text-gray-600 dark:text-white/70">{description}</p>
        </div>
        <div
          className="marquee-container relative overflow-hidden"
          style={{
            maskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
            WebkitMaskImage:
              "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
          }}
        >
          <div
            className="marquee-track flex w-max"
            style={
              {
                "--marquee-duration": animationDuration,
                "--marquee-direction": animationDirection,
                "--marquee-pause-on-hover": pauseOnHover ? "paused" : "running",
              } as React.CSSProperties
            }
          >
            {[0, 1].map((dup) =>
              STACK_ITEMS.map((item, index) => (
                <div
                  key={`${dup}-${item.name}-${index}`}
                  className="flex shrink-0 cursor-default items-center gap-2.5 px-7 py-4 opacity-75 transition-opacity duration-200 hover:opacity-100"
                >
                  <span className="size-2 rounded-full bg-[#ff6632]" />
                  <span className="text-base font-semibold tracking-tight text-gray-900 dark:text-white">
                    {item.name}
                  </span>
                  <span className="rounded border border-black/10 bg-black/5 px-1.5 py-0.5 font-mono text-[10px] tracking-wider text-gray-600 dark:border-white/15 dark:bg-white/5 dark:text-white/60">
                    {item.tag}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
