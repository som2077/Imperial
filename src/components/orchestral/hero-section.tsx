"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Calculator,
  CheckCircle2,
  Cpu,
  Gamepad2,
  Grid3X3,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { AnimatedGroup } from "./animated-group";
import { HeroHeader } from "./hero-header";
import { Highlighter } from "./highlighter";
import { EtherealShadow } from "./ethereal-shadow";

const transitionVariants = {
  item: {
    hidden: {
      opacity: 0,
      y: 12,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring" as const,
        bounce: 0.3,
        duration: 0.4,
      },
    },
  },
};

export function HeroSection() {
  const [activeTab, setActiveTab] = React.useState<"portfolio" | "standards" | "compliance">(
    "portfolio"
  );

  return (
    <div className="relative min-h-screen overflow-hidden bg-white text-gray-900 dark:bg-black dark:text-white">
      {/* Ethereal shadow background */}
      <div className="pointer-events-none absolute inset-0 -z-10 mask-[linear-gradient(to_bottom,black_40%,transparent_75%)]">
        <EtherealShadow
          color="rgba(128, 128, 128, 0.75)"
          animation={{ scale: 40, speed: 30 }}
          noise={{ opacity: 0.85, scale: 1.2 }}
          sizing="fill"
        />
      </div>

      <HeroHeader />

      <main className="overflow-hidden">
        <section>
          <div className="relative pt-24 md:pt-36">
            <div className="mx-auto max-w-7xl px-6">
              <div className="text-center sm:mx-auto lg:mt-0 lg:mr-auto">
                <AnimatedGroup variants={transitionVariants}>
                  <a
                    href={siteConfig.apps[0].playStoreUrl}
                    rel="noopener noreferrer"
                    target="_blank"
                    className="group mx-auto flex w-fit items-center gap-4 rounded-full border bg-zinc-100 p-1 pl-4 shadow-md shadow-zinc-950/5 transition-colors duration-300 hover:bg-white dark:border-white/10 dark:border-t-white/10 dark:bg-zinc-900 dark:shadow-zinc-950 dark:hover:bg-zinc-800"
                  >
                    <span className="text-xs text-gray-900 sm:text-sm dark:text-white">
                      Universal Calculator World v2.4.1 — Live on Google Play 📱
                    </span>
                    <span className="block h-4 w-0.5 border-l bg-gray-300 dark:bg-zinc-700" />

                    <div className="size-6 overflow-hidden rounded-full bg-white duration-500 group-hover:bg-zinc-100 dark:bg-black dark:group-hover:bg-zinc-700">
                      <div className="flex w-12 -translate-x-1/2 duration-500 ease-in-out group-hover:translate-x-0">
                        <span className="flex size-6">
                          <ArrowRight className="m-auto size-3" />
                        </span>
                        <span className="flex size-6">
                          <ArrowRight className="m-auto size-3" />
                        </span>
                      </div>
                    </div>
                  </a>
                </AnimatedGroup>

                <h1 className="mx-auto mt-8 max-w-5xl text-3xl leading-[1.15] font-bold tracking-tight text-balance sm:text-5xl md:text-6xl lg:mt-14 dark:text-white">
                  <span className="relative inline-block px-3 py-0.5 sm:px-3.5 sm:py-1">
                    <span className="absolute inset-0 rounded-lg bg-(--brand-primary) sm:rounded-xl" />
                    <span className="relative text-white">Crafting</span>
                  </span>{" "}
                  Intuitive Utilities &amp; <br className="hidden sm:block" /> Engaging Mobile{" "}
                  <span className="relative inline-block px-3 py-0.5 sm:px-3.5 sm:py-1">
                    <span className="absolute inset-0 rounded-lg bg-(--brand-primary) sm:rounded-xl" />
                    <span className="relative text-white">Games!</span>
                  </span>
                </h1>

                <p className="mx-auto mt-8 max-w-4xl text-base leading-relaxed text-balance text-gray-600 sm:text-xl dark:text-gray-300">
                  <strong className="font-semibold text-gray-900 dark:text-white">
                    {siteConfig.company.legalName}
                  </strong>{" "}
                  builds{" "}
                  <Highlighter action="underline" color="#ff6632">
                    100% offline-first Android apps
                  </Highlighter>{" "}
                  with{" "}
                  <span className="inline-block">
                    <Highlighter action="underline" color="#ff6632">
                      zero telemetry or ad trackers
                    </Highlighter>
                    ,
                  </span>{" "}
                  <br className="hidden md:block" />
                  native{" "}
                  <span className="inline-block">
                    <Highlighter action="underline" color="#ff6632">
                      60 FPS performance
                    </Highlighter>
                    ,
                  </span>{" "}
                  and{" "}
                  <Highlighter action="underline" color="#ff6632">
                    Google Play verified compliance
                  </Highlighter>
                </p>

                <AnimatedGroup
                  variants={{
                    container: {
                      visible: {
                        transition: {
                          staggerChildren: 0.05,
                          delayChildren: 0.1,
                        },
                      },
                    },
                    ...transitionVariants,
                  }}
                  className="mt-10 flex flex-col items-center justify-center gap-3 md:flex-row"
                >
                  <div className="rounded-[calc(var(--radius-xl)+0.125rem)] border border-black/10 bg-black/5 p-0.5 dark:border-white/15 dark:bg-white/10">
                    <Button
                      asChild
                      size="lg"
                      className="rounded-xl bg-gray-900 px-6 text-base text-white hover:bg-gray-800 dark:bg-white dark:text-black dark:hover:bg-white/90"
                    >
                      <a
                        href={siteConfig.company.googlePlayStoreUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <span className="text-nowrap">Google Play Profile</span>
                      </a>
                    </Button>
                  </div>
                  <Button asChild size="lg" variant="ghost" className="h-10.5 rounded-xl px-5">
                    <Link href="#portfolio">
                      <span className="text-nowrap">Explore Our Apps →</span>
                    </Link>
                  </Button>
                </AnimatedGroup>
              </div>
            </div>

            {/* Framed Studio Console Showcase (Orchestral-AI style dark window preview) */}
            <AnimatedGroup
              variants={{
                container: {
                  visible: {
                    transition: {
                      staggerChildren: 0.05,
                      delayChildren: 0.15,
                    },
                  },
                },
                ...transitionVariants,
              }}
            >
              <div className="relative mt-10 overflow-hidden px-4 sm:mt-14">
                <div className="relative mx-auto max-w-6xl overflow-hidden rounded-2xl border border-black/10 bg-zinc-950 p-3 shadow-2xl ring-1 ring-black/5 sm:p-4 dark:border-white/10 dark:bg-black dark:ring-white/15">
                  <div className="grid grid-cols-1 overflow-hidden rounded-xl border border-white/10 bg-[#08080a] text-left text-white lg:grid-cols-12">
                    {/* Left Studio Sidebar */}
                    <aside className="flex flex-col justify-between border-b border-white/10 bg-[#050507] p-5 lg:col-span-3 lg:border-r lg:border-b-0">
                      <div>
                        <div className="flex items-center gap-2.5 pb-6">
                          <span className="flex size-7 items-center justify-center rounded-lg bg-[#ff6632] text-xs font-bold text-white">
                            IT
                          </span>
                          <div>
                            <div className="text-sm font-semibold text-white">
                              {siteConfig.shortName}
                            </div>
                            <div className="font-mono text-[10px] text-white/50">
                              O.P.C. STUDIO INDIA
                            </div>
                          </div>
                        </div>

                        <div className="space-y-1.5 text-xs">
                          <button
                            type="button"
                            onClick={() => setActiveTab("portfolio")}
                            className={`flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left transition-colors ${
                              activeTab === "portfolio"
                                ? "bg-white/10 text-white"
                                : "text-white/60 hover:bg-white/5 hover:text-white"
                            }`}
                          >
                            <Gamepad2 className="size-3.5 text-[#ff6632]" />
                            <span>App Portfolio (3)</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setActiveTab("standards")}
                            className={`flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left transition-colors ${
                              activeTab === "standards"
                                ? "bg-white/10 text-white"
                                : "text-white/60 hover:bg-white/5 hover:text-white"
                            }`}
                          >
                            <Cpu className="size-3.5 text-[#ff6632]" />
                            <span>Native Architecture</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setActiveTab("compliance")}
                            className={`flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left transition-colors ${
                              activeTab === "compliance"
                                ? "bg-white/10 text-white"
                                : "text-white/60 hover:bg-white/5 hover:text-white"
                            }`}
                          >
                            <ShieldCheck className="size-3.5 text-[#ff6632]" />
                            <span>Play Verification</span>
                          </button>
                        </div>
                      </div>

                      <div className="mt-6 border-t border-white/10 pt-4">
                        <div className="text-xs font-medium text-white">
                          {siteConfig.company.legalName}
                        </div>
                        <div className="truncate font-mono text-[11px] text-white/50">
                          {siteConfig.company.supportEmail}
                        </div>
                      </div>
                    </aside>

                    {/* Main Studio Preview Pane */}
                    <div className="p-5 sm:p-7 lg:col-span-9">
                      {/* Top Progress Steps matching Orchestral-AI UI */}
                      <div className="mb-6 grid grid-cols-3 gap-4 border-b border-white/10 pb-4 font-mono text-[11px]">
                        <div>
                          <div className="mb-1.5 h-1 rounded-full bg-[#ff6632]" />
                          <span className="text-white">01. Offline-First</span>
                        </div>
                        <div>
                          <div className="mb-1.5 h-1 rounded-full bg-white/80" />
                          <span className="text-white/80">02. 60 FPS Native</span>
                        </div>
                        <div>
                          <div className="mb-1.5 h-1 rounded-full bg-white/30" />
                          <span className="text-white/60">03. Zero Trackers</span>
                        </div>
                      </div>

                      {/* Tab Pills */}
                      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                        <div className="inline-flex rounded-lg border border-white/10 bg-black p-1 text-xs">
                          <button
                            type="button"
                            onClick={() => setActiveTab("portfolio")}
                            className={`rounded-md px-3 py-1.5 transition-colors ${
                              activeTab === "portfolio"
                                ? "bg-[#ff6632] font-medium text-white"
                                : "text-white/60 hover:text-white"
                            }`}
                          >
                            Published Apps
                          </button>
                          <button
                            type="button"
                            onClick={() => setActiveTab("standards")}
                            className={`rounded-md px-3 py-1.5 transition-colors ${
                              activeTab === "standards"
                                ? "bg-[#ff6632] font-medium text-white"
                                : "text-white/60 hover:text-white"
                            }`}
                          >
                            Engineering Specs
                          </button>
                          <button
                            type="button"
                            onClick={() => setActiveTab("compliance")}
                            className={`rounded-md px-3 py-1.5 transition-colors ${
                              activeTab === "compliance"
                                ? "bg-[#ff6632] font-medium text-white"
                                : "text-white/60 hover:text-white"
                            }`}
                          >
                            Organization ID
                          </button>
                        </div>
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 font-mono text-[10px] text-emerald-400">
                          <span className="size-1.5 rounded-full bg-emerald-400" />
                          DATA SAFETY CERTIFIED
                        </span>
                      </div>

                      {activeTab === "portfolio" && (
                        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                          {siteConfig.apps.map((app, index) => {
                            const Icon =
                              index === 0 ? Calculator : index === 1 ? Gamepad2 : Grid3X3;
                            return (
                              <div
                                key={app.id}
                                className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#0d0d10] p-4 transition-colors hover:border-[#ff6632]/60"
                              >
                                <div>
                                  <div className="mb-3 flex items-center justify-between">
                                    <span className="flex size-8 items-center justify-center rounded-lg bg-[#ff6632]/15 text-[#ff6632]">
                                      <Icon className="size-4" />
                                    </span>
                                    <span className="rounded border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[10px] text-white/80">
                                      {app.version}
                                    </span>
                                  </div>
                                  <div className="mb-1 text-sm font-semibold text-white">
                                    {app.name}
                                  </div>
                                  <div className="mb-2 font-mono text-[10px] text-[#ff6632] uppercase">
                                    {app.badge}
                                  </div>
                                  <p className="text-xs leading-relaxed text-white/65">
                                    {app.tagline}
                                  </p>
                                </div>
                                <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 font-mono text-[11px] text-white/60">
                                  <span>{app.downloads}</span>
                                  <span>★ {app.rating}</span>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      )}

                      {activeTab === "standards" && (
                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                          <div className="rounded-xl border border-white/10 bg-[#0d0d10] p-4 font-mono text-xs">
                            <div className="mb-2 text-[#ff6632]">BUILD &amp; ENGINE TELEMETRY</div>
                            <div className="space-y-1.5 text-white/80">
                              <div>✔ Kotlin 2.1 + Jetpack Compose (Material 3)</div>
                              <div>✔ Flutter + Stockfish C++ WASM Engine</div>
                              <div>✔ React Native TurboModules + Skia 60 FPS</div>
                              <div>✔ Room / SQLite Encrypted Local Storage</div>
                            </div>
                          </div>
                          <div className="rounded-xl border border-white/10 bg-[#0d0d10] p-4 font-mono text-xs">
                            <div className="mb-2 text-emerald-400">PRIVACY &amp; BATTERY AUDIT</div>
                            <div className="space-y-1.5 text-white/80">
                              <div>✔ Zero Ad Trackers &amp; Zero GAID Collection</div>
                              <div>✔ Target SDK: Android 15 (API 35)</div>
                              <div>✔ Zero Background Wake-Locks</div>
                              <div>✔ 100% Core Functionality Offline</div>
                            </div>
                          </div>
                        </div>
                      )}

                      {activeTab === "compliance" && (
                        <div className="rounded-xl border border-white/10 bg-[#0d0d10] p-5 font-mono text-xs">
                          <div className="mb-3 flex items-center gap-2 text-emerald-400">
                            <CheckCircle2 className="size-4" />
                            <span>GOOGLE PLAY ORGANIZATION DEVELOPER VERIFICATION</span>
                          </div>
                          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                            <div>
                              <div className="text-white/45">LEGAL ENTITY</div>
                              <div className="text-white">{siteConfig.company.legalName}</div>
                            </div>
                            <div>
                              <div className="text-white/45">INCORPORATION</div>
                              <div className="text-white">Companies Act, 2013 • India</div>
                            </div>
                            <div>
                              <div className="text-white/45">REGISTERED ADDRESS</div>
                              <div className="text-white">Sector 62, Noida, UP 201309, India</div>
                            </div>
                            <div>
                              <div className="text-white/45">DEVELOPER SUPPORT SLA</div>
                              <div className="text-white">
                                {siteConfig.company.supportEmail} (&lt; 48h)
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedGroup>
          </div>
        </section>
      </main>
    </div>
  );
}
