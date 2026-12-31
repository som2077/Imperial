"use client";

import React from "react";
import { siteConfig } from "@/config/site";

const CALC_EXAMPLES = [
  { expr: "sin(45°) × √128 + 15%", ans: "= 11.5000", note: "0.4ms on-device Kotlin engine" },
  { expr: "1,024 GB → Terabytes", ans: "= 1.0000 TB", note: "150+ unit converters offline" },
  { expr: "298.15 K → Celsius", ans: "= 25.00 °C", note: "Room DB offline tape recall" },
];

export function FeatureTwo() {
  const app = siteConfig.apps[0];
  const [idx, setIdx] = React.useState(0);

  React.useEffect(() => {
    const id = setInterval(() => setIdx((prev) => (prev + 1) % CALC_EXAMPLES.length), 3200);
    return () => clearInterval(id);
  }, []);

  const current = CALC_EXAMPLES[idx];

  return (
    <section className="overflow-hidden bg-white py-20 text-gray-900 dark:bg-black dark:text-white">
      <div className="mx-auto max-w-7xl px-6 lg:px-16">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-8">
          {/* Left side - Coral Framed UI Showcase (matching Orchestral-AI two.png) */}
          <div className="relative lg:pr-8">
            <div className="rounded-2xl bg-gradient-to-br from-[#ff6632] via-[#fc7249] to-[#ffab91] p-5 shadow-2xl sm:p-7">
              <div className="rounded-xl border border-white/15 bg-[#09090b] p-5 text-white">
                <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
                  <span className="font-mono text-xs text-white/60">
                    COM.IMPERIALTECH.UNIVERSALCALCULATOR
                  </span>
                  <span className="rounded bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] text-emerald-400">
                    LIVE • {app.version}
                  </span>
                </div>

                <div className="mb-4 rounded-lg border border-white/10 bg-black p-4 font-mono">
                  <div className="text-xs text-white/50">EXPRESSION TAPE</div>
                  <div className="mt-1 text-base font-semibold text-white">{current.expr}</div>
                  <div className="mt-1 text-2xl font-bold text-[#ff6632]">{current.ans}</div>
                  <div className="mt-2 text-[11px] text-white/60">{current.note}</div>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  {app.techStack.map((tech) => (
                    <div
                      key={tech}
                      className="rounded-lg border border-white/10 bg-[#121216] px-3 py-2 font-mono text-[11px] text-white/80"
                    >
                      {tech}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right side - Text content */}
          <div className="flex flex-col justify-center lg:pl-8">
            <div className="mb-3 font-mono text-xs tracking-wider text-[#ff6632] uppercase">
              01 / {app.badge} • {app.downloads} Downloads
            </div>
            <h2 className="mb-6 text-3xl font-bold text-gray-900 lg:text-4xl dark:text-white">
              {app.name}
            </h2>
            <p className="mb-8 text-base leading-relaxed text-gray-600 lg:text-lg dark:text-gray-300">
              {app.description} Built with Kotlin &amp; Jetpack Compose for instant calculations,
              150+ multi-category unit conversions, and strictly on-device formula recall with zero
              ad trackers.
            </p>
            <div>
              <a
                href={app.playStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-lg font-medium text-gray-900 transition-colors hover:text-[#ff6632] dark:text-white dark:hover:text-[#ffab91]"
              >
                Get on Google Play
                <svg className="ml-2 h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
