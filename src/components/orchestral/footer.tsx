"use client";

import Link from "next/link";
import { Globe, Mail, Smartphone } from "lucide-react";
import { siteConfig } from "@/config/site";

export function OrchestralFooter() {
  return (
    <footer className="border-t border-white/10 bg-[#ff6632] py-14 text-white">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Navigation Links */}
        <nav
          aria-label="Footer navigation"
          className="mb-8 flex flex-wrap justify-center gap-x-8 gap-y-3"
        >
          <Link
            href="/apps"
            className="text-sm font-medium text-white transition-colors hover:text-white/75"
          >
            Our Apps
          </Link>
          <Link
            href="/privacy"
            className="text-sm font-medium text-white transition-colors hover:text-white/75"
          >
            Privacy Policy
          </Link>
          <Link
            href="/terms"
            className="text-sm font-medium text-white transition-colors hover:text-white/75"
          >
            Terms of Service
          </Link>
          <Link
            href="/delete-data"
            className="text-sm font-medium text-white transition-colors hover:text-white/75"
          >
            Data Deletion
          </Link>
          <Link
            href="/contact"
            className="text-sm font-medium text-white transition-colors hover:text-white/75"
          >
            Get Support
          </Link>
          <Link
            href={siteConfig.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-white transition-colors hover:text-white/75"
          >
            GitHub
          </Link>
        </nav>

        {/* Social & Store Icons */}
        <div className="mb-8 flex justify-center gap-6">
          <a
            href={siteConfig.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-white transition-colors hover:text-white/75"
            aria-label="GitHub"
          >
            <svg className="size-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
              />
            </svg>
          </a>
          <a
            href={siteConfig.company.googlePlayStoreUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-white transition-colors hover:text-white/75"
            aria-label="Google Play Developer Profile"
          >
            <Smartphone className="size-5" />
          </a>
          <Link
            href="/apps"
            className="text-white transition-colors hover:text-white/75"
            aria-label="Imperial Tech Website"
          >
            <Globe className="size-5" />
          </Link>
          <a
            href={`mailto:${siteConfig.company.supportEmail}`}
            className="text-white transition-colors hover:text-white/75"
            aria-label="Email Support"
          >
            <Mail className="size-5" />
          </a>
        </div>

        {/* Registered Company & Copyright */}
        <div className="space-y-1.5 text-center">
          <p className="text-sm font-medium text-white">
            © 2026 {siteConfig.company.legalName} All rights reserved.
          </p>
          <p className="text-xs text-white/85">
            {siteConfig.company.registeredAddress} • {siteConfig.company.supportEmail}
          </p>
        </div>
      </div>
    </footer>
  );
}
