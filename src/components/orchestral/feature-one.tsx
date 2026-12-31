"use client";

import Link from "next/link";
import { ArrowUpRight, Check, Shield } from "lucide-react";
import { siteConfig } from "@/config/site";

export function FeatureOne() {
  return (
    <section
      id="portfolio"
      className="overflow-hidden bg-white py-20 text-gray-900 dark:bg-black dark:text-white"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-16">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-2xl font-bold tracking-tight text-gray-900 lg:text-4xl dark:text-white">
            Our Apps — Offline-First Utilities &amp; Logic Games
          </h2>
          <p className="mx-auto max-w-2xl text-sm text-gray-600 lg:text-base dark:text-white/70">
            Every release from {siteConfig.company.legalName} runs natively on Android with local
            SQLite storage, sub-16ms frame rates, and zero third-party ad trackers.
          </p>
        </div>

        {/* Coral-Orange Framed Showcase matching Orchestral-AI FeatureOne (one.png) */}
        <div className="rounded-3xl bg-gradient-to-br from-[#ff6632] via-[#fc7249] to-[#ffab91] p-4 shadow-2xl sm:p-8">
          <div className="rounded-2xl border border-white/15 bg-[#09090b] p-6 text-white sm:p-8">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <div className="font-mono text-xs tracking-wider text-[#ff6632] uppercase">
                  Google Play Developer Portfolio
                </div>
                <h3 className="mt-1 text-xl font-bold text-white sm:text-2xl">
                  {siteConfig.company.legalName} App Ecosystem
                </h3>
              </div>
              <a
                href={siteConfig.company.googlePlayStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-white px-4 py-2 text-xs font-semibold text-black transition-opacity hover:opacity-90"
              >
                <span>Open Google Play Store</span>
                <ArrowUpRight className="size-3.5" />
              </a>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
              {siteConfig.apps.map((app) => (
                <div
                  key={app.id}
                  className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#111115] p-5"
                >
                  <div>
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <span className="rounded-full bg-[#ff6632]/15 px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#ff8b64] uppercase">
                        {app.badge}
                      </span>
                      <span className="font-mono text-xs text-white/50">{app.version}</span>
                    </div>

                    <h4 className="mb-2 text-lg font-bold text-white">{app.name}</h4>
                    <p className="mb-4 text-xs leading-relaxed text-white/70">{app.description}</p>

                    <ul className="space-y-2 text-xs text-white/80">
                      {app.features.slice(0, 3).map((feat) => (
                        <li key={feat} className="flex items-start gap-2">
                          <Check className="mt-0.5 size-3.5 shrink-0 text-[#ff6632]" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 text-xs">
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] text-emerald-400">
                      <Shield className="size-3" />
                      {app.privacyHighlights[0]}
                    </span>
                    <Link
                      href="/apps"
                      className="font-semibold text-white transition-colors hover:text-[#ff6632]"
                    >
                      Details →
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
