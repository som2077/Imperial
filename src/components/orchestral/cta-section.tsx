"use client";

import Link from "next/link";
import { siteConfig } from "@/config/site";

export interface CTAProps {
  title?: string;
  title2?: string;
  description?: string;
  primaryButtonText?: string;
  primaryButtonHref?: string;
  secondaryButtonText?: string;
  secondaryButtonHref?: string;
}

export function CTASection({
  title = "Software built to respect your time,",
  title2 = "your device, and your privacy.",
  description = "Explore our offline-first Android utilities and logic games published under Imperial Tech O.P.C., backed by transparent Data Safety disclosures and direct human engineering support.",
  primaryButtonText = "Explore Our Apps",
  primaryButtonHref = "/apps",
  secondaryButtonText = "Contact Support",
  secondaryButtonHref = "/contact",
}: CTAProps) {
  return (
    <section className="overflow-hidden bg-white py-28 text-gray-900 lg:py-36 dark:bg-black dark:text-white">
      <div className="mx-auto max-w-6xl px-6 lg:px-12">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 lg:text-4xl dark:text-white">
            {title}
          </h2>
          <h2 className="mb-6 text-3xl font-bold tracking-tight text-gray-900 lg:text-4xl dark:text-white">
            {title2}
          </h2>
          <p className="mx-auto mb-10 max-w-3xl text-sm leading-relaxed text-gray-600 lg:text-base dark:text-gray-300">
            {description}
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href={primaryButtonHref}>
              <button
                type="button"
                className="cursor-pointer rounded-md bg-gray-900 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-gray-800 dark:bg-white dark:text-black dark:hover:bg-white/90"
              >
                {primaryButtonText}
              </button>
            </Link>
            <Link
              href={secondaryButtonHref}
              className="text-sm leading-6 font-semibold text-gray-900 transition-opacity hover:opacity-80 dark:text-white"
            >
              {secondaryButtonText} <span aria-hidden="true">→</span>
            </Link>
            <a
              href={siteConfig.company.googlePlayStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm leading-6 font-semibold text-[#ff6632] transition-opacity hover:opacity-80"
            >
              Google Play Profile <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
