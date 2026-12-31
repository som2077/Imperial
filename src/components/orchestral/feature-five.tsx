"use client";

import Link from "next/link";
import { siteConfig } from "@/config/site";

export function FeatureFive() {
  return (
    <section
      id="standards"
      className="overflow-hidden bg-white py-20 text-gray-900 dark:bg-black dark:text-white"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-16">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-8">
          {/* Left side - Text content */}
          <div className="flex flex-col justify-center lg:pr-8">
            <div className="mb-3 font-mono text-xs tracking-wider text-[#ff6632] uppercase">
              Engineering Benchmarks &amp; Data Safety
            </div>
            <h2 className="mb-6 text-3xl font-bold text-gray-900 lg:text-4xl dark:text-white">
              Pure Performance, Zero Trackers &amp; Verified APK Security
            </h2>
            <p className="mb-8 text-base leading-relaxed text-gray-600 lg:text-lg dark:text-gray-300">
              Every release compiled by {siteConfig.company.legalName} targets Android 15 (API 35)
              with zero dangerous permissions, zero Google Advertising ID harvesting, and sub-16ms
              touch responsiveness across budget and flagship devices.
            </p>
            <div>
              <Link
                href="/privacy"
                className="inline-flex items-center text-lg font-medium text-gray-900 transition-colors hover:text-[#ff6632] dark:text-white dark:hover:text-[#ffab91]"
              >
                Read Privacy &amp; Data Safety Policy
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

          {/* Right side - APK Audit Card with gradient glow (matching Orchestral-AI seven.png) */}
          <div className="relative lg:pl-8">
            <div className="relative overflow-hidden rounded-2xl border border-black/10 bg-[#09090b] p-6 text-white shadow-2xl dark:border-white/10">
              <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3 font-mono text-xs">
                <span className="text-white/60">APK MANIFEST SECURITY AUDIT</span>
                <span className="rounded bg-emerald-500/15 px-2 py-0.5 text-emerald-400">
                  100% COMPLIANT
                </span>
              </div>

              <div className="mb-4 grid grid-cols-2 gap-3 font-mono text-xs">
                {siteConfig.stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-lg border border-white/10 bg-[#121216] p-3"
                  >
                    <div className="text-lg font-bold text-[#ff6632]">{stat.value}</div>
                    <div className="mt-0.5 text-white">{stat.label}</div>
                    <div className="mt-1 text-[10px] text-white/55">{stat.description}</div>
                  </div>
                ))}
              </div>

              <div className="space-y-1.5 rounded-lg border border-white/10 bg-black p-4 font-mono text-xs text-white/80">
                <div>✔ Target SDK: Android 15 (API 35) &amp; Android 14</div>
                <div>✔ Dangerous Permissions: NONE (No Contacts / Location)</div>
                <div>✔ Third-Party Ad Networks: NONE</div>
                <div className="text-white/50">
                  ℹ {siteConfig.company.legalName} • D-U-N-S Verified Organization
                </div>
              </div>

              <div className="pointer-events-none absolute right-0 bottom-0 h-1/2 w-1/2 rounded-tl-full bg-gradient-to-tl from-yellow-400 via-pink-400 to-purple-400 opacity-30 blur-3xl" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
