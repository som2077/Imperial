"use client";

import React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import {
  ArrowRight,
  Calculator,
  CheckCircle2,
  Cpu,
  Gamepad2,
  Grid3X3,
  Lock,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

export interface OrbitHeroProps {
  brand?: string;
  titleLine1?: string;
  titleLine2?: string;
  subtitle?: string;
  primaryCta?: string;
  primaryHref?: string;
  secondaryCta?: string;
  secondaryHref?: string;
  ringSeconds?: number;
  className?: string;
}

const ORBIT_TILES = [
  {
    title: "Universal Calculator",
    tag: "v2.4.1 • LIVE",
    metric: "150+ Converters",
    accent: "from-[#ff6632]/30 to-[#fc7249]/10",
    icon: Calculator,
  },
  {
    title: "Chess Pocket",
    tag: "STOCKFISH WASM",
    metric: "10,000+ Puzzles",
    accent: "from-violet-500/25 to-fuchsia-500/10",
    icon: Gamepad2,
  },
  {
    title: "Sudoku Daily",
    tag: "60 FPS SKIA",
    metric: "4 Difficulty Tiers",
    accent: "from-amber-500/25 to-orange-500/10",
    icon: Grid3X3,
  },
  {
    title: "Zero Telemetry",
    tag: "DATA SAFETY",
    metric: "0 Ad Trackers",
    accent: "from-emerald-500/25 to-teal-500/10",
    icon: ShieldCheck,
  },
  {
    title: "100% Offline",
    tag: "ROOM / SQLITE",
    metric: "On-Device Storage",
    accent: "from-sky-500/25 to-indigo-500/10",
    icon: Lock,
  },
  {
    title: "Native Android",
    tag: "ANDROID 15",
    metric: "Sub-16ms Touch",
    accent: "from-[#ff6632]/30 to-rose-500/10",
    icon: Cpu,
  },
  {
    title: "Battery Friendly",
    tag: "ZERO WAKELOCK",
    metric: "Lightweight APK",
    accent: "from-yellow-500/25 to-orange-500/10",
    icon: Zap,
  },
  {
    title: "D-U-N-S Verified",
    tag: "O.P.C. INDIA",
    metric: "< 48h Support SLA",
    accent: "from-emerald-500/25 to-cyan-500/10",
    icon: CheckCircle2,
  },
];

const blurInVariant = (delay = 0) => ({
  initial: { opacity: 0, y: 16, filter: "blur(8px)" },
  animate: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const },
  },
});

export function OrbitHero({
  brand = siteConfig.company.legalName,
  titleLine1 = "Crafting Intuitive Utilities",
  titleLine2 = "& Engaging Mobile Games.",
  subtitle = "Imperial Tech O.P.C. builds 100% offline-first Android apps with zero telemetry, native 60 FPS performance, and verified Google Play compliance.",
  primaryCta = "Google Play Profile",
  primaryHref = siteConfig.company.googlePlayStoreUrl,
  secondaryCta = "Explore Our Apps",
  secondaryHref = "#portfolio",
  ringSeconds = 46,
  className,
}: OrbitHeroProps) {
  const isExternalPrimary = primaryHref.startsWith("http");

  return (
    <section
      className={cn(
        "relative overflow-hidden bg-white pt-28 pb-16 text-gray-900 sm:pt-36 sm:pb-24 dark:bg-black dark:text-white",
        className
      )}
    >
      <style>
        {`
          @keyframes orbit-ring-spin {
            0% {
              transform: rotateX(-11deg) rotateY(0deg);
            }
            100% {
              transform: rotateX(-11deg) rotateY(360deg);
            }
          }
          @keyframes orbit-badge-spin {
            0% {
              transform: rotate(0deg);
            }
            100% {
              transform: rotate(360deg);
            }
          }
          .orbit-ring-3d {
            transform-style: preserve-3d;
            animation: orbit-ring-spin var(--orbit-seconds, 46s) linear infinite;
          }
          .orbit-stage:hover .orbit-ring-3d {
            animation-play-state: paused;
          }
          .orbit-seal-spin {
            animation: orbit-badge-spin 22s linear infinite;
          }
          @media (prefers-reduced-motion: reduce) {
            .orbit-ring-3d,
            .orbit-seal-spin {
              animation: none;
            }
          }
        `}
      </style>

      {/* Ambient radial light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-0 h-[620px] opacity-60"
        style={{
          background:
            "radial-gradient(ellipse 65% 50% at 50% 10%, rgba(255, 102, 50, 0.18) 0%, rgba(120, 120, 120, 0.08) 45%, transparent 78%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        {/* Top pill badge */}
        <motion.div {...blurInVariant(0)} className="flex justify-center">
          <a
            href={siteConfig.apps[0].playStoreUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 rounded-full border border-black/10 bg-zinc-100/90 px-4 py-1.5 text-xs text-gray-800 shadow-sm backdrop-blur-md transition-colors hover:border-[#ff6632]/50 dark:border-white/15 dark:bg-zinc-900/80 dark:text-white/90"
          >
            <span className="inline-flex size-2 rounded-full bg-[#ff6632]" />
            <span className="font-medium">{brand}</span>
            <span className="text-gray-400 dark:text-white/30">•</span>
            <span className="text-gray-600 dark:text-white/75">
              Universal Calculator v2.4.1 Live on Google Play
            </span>
            <ArrowRight className="size-3.5 text-[#ff6632] transition-transform group-hover:translate-x-0.5" />
          </a>
        </motion.div>

        {/* Editorial Serif Headline */}
        <motion.h1
          {...blurInVariant(0.08)}
          className="mx-auto mt-7 max-w-4xl text-center text-4xl leading-[1.08] font-bold tracking-tight text-balance sm:text-6xl lg:text-[68px]"
        >
          <span className="block">{titleLine1}</span>
          <span className="mt-1 block">
            {titleLine2.split(" ").slice(0, -1).join(" ")}{" "}
            <span className="relative inline-block px-3 py-0.5">
              <span className="absolute inset-0 rounded-xl bg-[#ff6632]" aria-hidden="true" />
              <span className="relative text-white">{titleLine2.split(" ").slice(-1)[0]}</span>
            </span>
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          {...blurInVariant(0.16)}
          className="mx-auto mt-6 max-w-2xl text-center text-base leading-relaxed text-gray-600 sm:text-lg dark:text-gray-300"
        >
          {subtitle}
        </motion.p>

        {/* Primary & Secondary CTAs */}
        <motion.div
          {...blurInVariant(0.24)}
          className="mt-8 flex flex-wrap items-center justify-center gap-3"
        >
          <Button
            asChild
            size="lg"
            className="rounded-xl bg-gray-900 px-6 text-sm font-semibold text-white shadow-lg hover:bg-gray-800 dark:bg-white dark:text-black dark:hover:bg-white/90"
          >
            {isExternalPrimary ? (
              <a href={primaryHref} target="_blank" rel="noopener noreferrer">
                <span>{primaryCta}</span>
              </a>
            ) : (
              <Link href={primaryHref}>
                <span>{primaryCta}</span>
              </Link>
            )}
          </Button>

          <Button
            asChild
            size="lg"
            variant="outline"
            className="rounded-xl border-black/15 px-6 text-sm font-semibold dark:border-white/20 dark:bg-white/5 dark:hover:bg-white/10"
          >
            <Link href={secondaryHref}>
              <span>{secondaryCta} →</span>
            </Link>
          </Button>
        </motion.div>

        {/* 3D Orbit Cards Stage */}
        <motion.div
          {...blurInVariant(0.32)}
          className="orbit-stage relative mx-auto mt-10 flex h-[430px] w-full max-w-6xl items-center justify-center sm:mt-14 sm:h-[490px]"
        >
          {/* Floating Left Note Card + Connector Line (Desktop) */}
          <div className="pointer-events-none absolute top-14 left-0 z-20 hidden w-64 lg:block xl:left-4">
            <motion.div
              initial={{ opacity: 0, x: -20, filter: "blur(6px)" }}
              animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.7, delay: 0.45 }}
              className="pointer-events-auto rounded-2xl border border-black/10 bg-white/85 p-4 shadow-xl backdrop-blur-md dark:border-white/15 dark:bg-[#0d0d11]/85"
            >
              <div className="mb-2 flex items-center gap-2">
                <div className="flex -space-x-2">
                  {["UC", "CP", "SD"].map((abbr, i) => (
                    <span
                      key={abbr}
                      className={cn(
                        "flex size-7 items-center justify-center rounded-full border-2 border-white font-mono text-[10px] font-bold text-white dark:border-[#0d0d11]",
                        i === 0 ? "bg-[#ff6632]" : i === 1 ? "bg-violet-600" : "bg-amber-600"
                      )}
                    >
                      {abbr}
                    </span>
                  ))}
                </div>
                <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-500">
                  ★ 4.8 PLAY
                </span>
              </div>
              <p className="text-xs leading-relaxed text-gray-700 dark:text-white/80">
                Trusted by 50,000+ Android users worldwide for offline utilities &amp; puzzles.
              </p>
            </motion.div>

            {/* Draw-in SVG Connector */}
            <svg
              className="mt-1 ml-12 h-16 w-40 text-gray-400/60 dark:text-white/25"
              viewBox="0 0 160 64"
              fill="none"
              aria-hidden="true"
            >
              <motion.path
                d="M 8 4 Q 40 44 152 54"
                stroke="currentColor"
                strokeWidth="1.25"
                strokeDasharray="4 4"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1.1, delay: 0.6 }}
              />
              <motion.circle
                cx="152"
                cy="54"
                r="3.5"
                fill="#ff6632"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 1.4 }}
              />
            </svg>
          </div>

          {/* Floating Right Note Card + Connector Line (Desktop) */}
          <div className="pointer-events-none absolute right-0 bottom-14 z-20 hidden w-64 lg:block xl:right-4">
            <svg
              className="mr-12 mb-1 ml-auto h-16 w-40 text-gray-400/60 dark:text-white/25"
              viewBox="0 0 160 64"
              fill="none"
              aria-hidden="true"
            >
              <motion.path
                d="M 8 10 Q 115 20 152 60"
                stroke="currentColor"
                strokeWidth="1.25"
                strokeDasharray="4 4"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1.1, delay: 0.65 }}
              />
              <motion.circle
                cx="8"
                cy="10"
                r="3.5"
                fill="#ff6632"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 1.45 }}
              />
            </svg>

            <motion.div
              initial={{ opacity: 0, x: 20, filter: "blur(6px)" }}
              animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="pointer-events-auto rounded-2xl border border-black/10 bg-white/85 p-4 shadow-xl backdrop-blur-md dark:border-white/15 dark:bg-[#0d0d11]/85"
            >
              <div className="mb-1.5 flex items-center gap-2 text-[#ff6632]">
                <Sparkles className="size-4" />
                <span className="font-mono text-[10px] font-semibold tracking-wider uppercase">
                  Privacy-First Core
                </span>
              </div>
              <p className="text-xs leading-relaxed text-gray-700 dark:text-white/80">
                Zero ad trackers. Local SQLite storage. Verified under Companies Act, 2013 (India).
              </p>
            </motion.div>
          </div>

          {/* Rotating Circular Studio Seal Badge */}
          <div className="pointer-events-none absolute top-4 right-6 z-20 hidden sm:block lg:top-8 lg:right-16">
            <div className="relative flex size-24 items-center justify-center">
              <svg
                viewBox="0 0 100 100"
                className="orbit-seal-spin size-full text-gray-500 dark:text-white/45"
              >
                <defs>
                  <path
                    id="orbit-seal-path"
                    d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                  />
                </defs>
                <text className="fill-current font-mono text-[7px] tracking-[1.4px] uppercase">
                  <textPath href="#orbit-seal-path">IMPERIAL TECH • OFFLINE FIRST •</textPath>
                </text>
              </svg>
              <span className="absolute flex size-8 items-center justify-center rounded-full bg-[#ff6632] text-[10px] font-bold text-white shadow-md">
                IT
              </span>
            </div>
          </div>

          {/* Central Monolith Portrait / Studio Hub wrapped inside the 3D Ring */}
          <div className="relative z-10 flex size-52 flex-col items-center justify-center rounded-full border border-black/15 bg-gradient-to-b from-zinc-100 via-white to-zinc-200 p-6 text-center shadow-2xl sm:size-64 dark:border-white/20 dark:from-[#1b1b22] dark:via-[#0b0b0f] dark:to-black">
            <div
              className="pointer-events-none absolute inset-0 rounded-full opacity-60 blur-2xl"
              style={{
                background: "radial-gradient(circle, rgba(255,102,50,0.32) 0%, transparent 70%)",
              }}
            />
            <div className="relative flex flex-col items-center">
              <span className="mb-2 inline-flex size-12 items-center justify-center rounded-2xl bg-[#ff6632] font-mono text-base font-bold text-white shadow-lg">
                IT
              </span>
              <span className="text-base font-bold tracking-tight sm:text-lg">
                {siteConfig.shortName}
              </span>
              <span className="mt-0.5 font-mono text-[10px] tracking-widest text-gray-500 uppercase dark:text-white/55">
                O.P.C. STUDIO INDIA
              </span>
              <div className="mt-3 flex items-center gap-2 rounded-full border border-black/10 bg-black/5 px-3 py-1 font-mono text-[10px] text-gray-700 dark:border-white/15 dark:bg-white/5 dark:text-white/80">
                <span className="size-1.5 animate-pulse rounded-full bg-emerald-400" />3 APPS • 100%
                OFFLINE
              </div>
            </div>
          </div>

          {/* 3D Perspective Orbiting Ring of Curved Glass Cards */}
          <div
            className="pointer-events-none absolute inset-0 flex items-center justify-center"
            style={{ perspective: "1350px" }}
          >
            <div
              className="orbit-ring-3d relative flex size-1 items-center justify-center"
              style={
                {
                  "--orbit-seconds": `${ringSeconds}s`,
                } as React.CSSProperties
              }
            >
              {ORBIT_TILES.map((tile, idx) => {
                const angle = (360 / ORBIT_TILES.length) * idx;
                const Icon = tile.icon;
                return (
                  <div
                    key={tile.title}
                    className="pointer-events-auto absolute h-32 w-44 sm:h-36 sm:w-48"
                    style={{
                      transform: `rotateY(${angle}deg) translateZ(310px)`,
                      backfaceVisibility: "visible",
                    }}
                  >
                    <div
                      className={cn(
                        "flex h-full w-full flex-col justify-between rounded-2xl border border-black/15 bg-gradient-to-br p-4 shadow-xl backdrop-blur-xl transition-transform duration-300 hover:scale-105 dark:border-white/20 dark:bg-[#0c0c10]/85",
                        tile.accent
                      )}
                    >
                      <div className="flex items-center justify-between">
                        <span className="flex size-8 items-center justify-center rounded-lg border border-black/10 bg-white/80 text-[#ff6632] dark:border-white/15 dark:bg-black/60">
                          <Icon className="size-4" />
                        </span>
                        <span className="rounded-md border border-black/10 bg-white/70 px-1.5 py-0.5 font-mono text-[9px] font-medium text-gray-700 dark:border-white/15 dark:bg-black/50 dark:text-white/75">
                          {tile.tag}
                        </span>
                      </div>

                      <div>
                        <div className="text-sm font-bold text-gray-900 dark:text-white">
                          {tile.title}
                        </div>
                        <div className="mt-0.5 font-mono text-[11px] text-gray-600 dark:text-white/70">
                          {tile.metric}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
