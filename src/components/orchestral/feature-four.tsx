"use client";

import React from "react";
import Link from "next/link";
import { siteConfig } from "@/config/site";

export function FeatureFour() {
  const app = siteConfig.apps[2];
  const [seconds, setSeconds] = React.useState(258);

  React.useEffect(() => {
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, []);

  const mm = String(Math.floor(seconds / 60)).padStart(2, "0");
  const ss = String(seconds % 60).padStart(2, "0");

  return (
    <section className="overflow-hidden bg-white py-20 text-gray-900 dark:bg-black dark:text-white">
      <div className="mx-auto max-w-7xl px-6 lg:px-16">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-8">
          {/* Left side - Coral Framed UI Showcase (matching Orchestral-AI five.png) */}
          <div className="relative lg:pr-8">
            <div className="rounded-2xl bg-gradient-to-br from-[#ff6632] via-[#fc7249] to-[#ffab91] p-5 shadow-2xl sm:p-7">
              <div className="rounded-xl border border-white/15 bg-[#09090b] p-5 text-white">
                <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3 font-mono text-xs">
                  <span className="text-white/60">DAILY SUDOKU CHALLENGE</span>
                  <span className="text-emerald-400">
                    {mm}:{ss} • 0 MISTAKES
                  </span>
                </div>

                <div className="mx-auto grid max-w-[260px] grid-cols-4 gap-2 rounded-xl border border-white/10 bg-black p-3 font-mono text-base">
                  {[
                    "5",
                    "3",
                    "7",
                    "·",
                    "6",
                    "·",
                    "9",
                    "1",
                    "8",
                    "4",
                    "·",
                    "2",
                    "1",
                    "9",
                    "5",
                    "·",
                  ].map((val, idx) => (
                    <div
                      key={idx}
                      className={`flex aspect-square items-center justify-center rounded-lg border ${
                        idx === 2
                          ? "border-[#ff6632] bg-[#ff6632]/20 font-bold text-white"
                          : val === "·"
                            ? "border-dashed border-white/15 bg-white/[0.02] text-xs text-white/30"
                            : "border-white/10 bg-[#121216] text-white"
                      }`}
                    >
                      {val}
                    </div>
                  ))}
                </div>

                <div className="mt-4 flex items-center justify-between font-mono text-[11px] text-white/60">
                  <span>Easy • Medium • Hard • Master</span>
                  <span className="text-[#ff8b64]">60 FPS Skia</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right side - Text content */}
          <div className="flex flex-col justify-center lg:pl-8">
            <div className="mb-3 font-mono text-xs tracking-wider text-[#ff6632] uppercase">
              03 / {app.badge} • {app.version}
            </div>
            <h2 className="mb-6 text-3xl font-bold text-gray-900 lg:text-4xl dark:text-white">
              {app.name}
            </h2>
            <p className="mb-8 text-base leading-relaxed text-gray-600 lg:text-lg dark:text-gray-300">
              {app.description} Built with React Native TurboModules &amp; Skia for fluid 60 FPS
              AMOLED rendering, smart pencil notes, and 100% local game saves without requiring an
              account.
            </p>
            <div>
              <Link
                href="/apps"
                className="inline-flex items-center text-lg font-medium text-gray-900 transition-colors hover:text-[#ff6632] dark:text-white dark:hover:text-[#ffab91]"
              >
                Explore App Details
                <svg className="ml-2 h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
