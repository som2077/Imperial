"use client";

import Link from "next/link";
import { siteConfig } from "@/config/site";

export function FeatureThree() {
  const app = siteConfig.apps[1];

  return (
    <section className="overflow-hidden bg-white py-20 text-gray-900 dark:bg-black dark:text-white">
      <div className="mx-auto max-w-7xl px-6 lg:px-16">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-8">
          {/* Left side - Text content */}
          <div className="flex flex-col justify-center lg:pr-8">
            <div className="mb-3 font-mono text-xs tracking-wider text-[#ff6632] uppercase">
              02 / {app.badge} • {app.version}
            </div>
            <h2 className="mb-6 text-3xl font-bold text-gray-900 lg:text-4xl dark:text-white">
              {app.name} — Offline Tactical Chess
            </h2>
            <p className="mb-8 text-base leading-relaxed text-gray-600 lg:text-lg dark:text-gray-300">
              {app.description} Includes over 10,000 curated tactical puzzle challenges and an
              adaptive offline Stockfish engine from 800 to 2400 ELO — zero interstitial video ads
              and 100% offline progression.
            </p>
            <div>
              <Link
                href="#contact"
                className="inline-flex items-center text-lg font-medium text-gray-900 transition-colors hover:text-[#ff6632] dark:text-white dark:hover:text-[#ffab91]"
              >
                Request Early Access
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

          {/* Right side - Image card with Orchestral-AI signature gradient glow */}
          <div className="relative lg:pl-8">
            <div className="relative overflow-hidden rounded-2xl border border-black/10 bg-[#09090b] p-6 text-white shadow-2xl dark:border-white/10">
              <div className="mb-4 flex items-center justify-between font-mono text-xs">
                <span className="text-white/60">STOCKFISH C++ WASM • OFFLINE</span>
                <span className="text-[#ff6632]">MATE IN 2 • +M2</span>
              </div>

              <div className="mx-auto grid max-w-[260px] grid-cols-4 gap-1 rounded-xl border border-white/10 bg-black p-3 text-center text-2xl">
                {["♜", "♞", "♚", "", "♟", "♟", "", "♟", "", "", "♕", "", "♖", "", "♔", "♖"].map(
                  (piece, i) => {
                    const row = Math.floor(i / 4);
                    const col = i % 4;
                    const dark = (row + col) % 2 === 1;
                    const highlight = i === 10;
                    return (
                      <div
                        key={i}
                        className={`flex aspect-square items-center justify-center rounded ${
                          highlight
                            ? "border border-[#ff6632] bg-[#ff6632]/25 text-white"
                            : dark
                              ? "bg-[#1a1a20] text-white/85"
                              : "bg-[#101014] text-white/75"
                        }`}
                      >
                        {piece}
                      </div>
                    );
                  }
                )}
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-3 font-mono text-[11px] text-white/70">
                <span>1. Qh7+ Kf8 2. Qh8#</span>
                <span className="text-emerald-400">800–2400 ELO</span>
              </div>

              {/* Gradient overlay on bottom-right matching Orchestral-AI */}
              <div className="pointer-events-none absolute right-0 bottom-0 h-1/2 w-1/2 rounded-tl-full bg-gradient-to-tl from-yellow-400 via-pink-400 to-purple-400 opacity-30 blur-3xl" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
