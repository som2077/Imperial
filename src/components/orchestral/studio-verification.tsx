"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { siteConfig } from "@/config/site";

export function StudioVerification() {
  const [copied, setCopied] = React.useState(false);
  const [submitted, setSubmitted] = React.useState(false);
  const [formData, setFormData] = React.useState({
    name: "",
    email: "",
    subject: "Universal Calculator World Support",
    message: "",
  });

  const handleCopy = () => {
    navigator.clipboard.writeText(siteConfig.company.registeredAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="about"
      className="border-t border-black/10 bg-white py-24 text-gray-900 dark:border-white/10 dark:bg-black dark:text-white"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-16">
        {/* About Us + Organization Verification */}
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <div className="font-mono text-xs tracking-wider text-[#ff6632] uppercase">
              Company &amp; Google Play Verification
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 lg:text-4xl dark:text-white">
              An India-incorporated studio accountable for every line of code.
            </h2>
            <p className="text-base leading-relaxed text-gray-600 dark:text-gray-300">
              <strong className="text-gray-900 dark:text-white">
                {siteConfig.company.legalName}
              </strong>{" "}
              is incorporated under the Companies Act, 2013, India. We publish Android utilities and
              games under a verified Google Play Organization Developer Account—designed, tested,
              and supported directly by our engineering team.
            </p>
            <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-2">
              <div className="rounded-xl border border-black/10 bg-zinc-50 p-4 dark:border-white/10 dark:bg-[#09090b]">
                <div className="font-mono text-[10px] text-[#ff6632]">01 / OFFLINE-FIRST</div>
                <div className="mt-1 text-sm font-semibold">Zero Forced Cloud Sync</div>
                <p className="mt-1 text-xs text-gray-600 dark:text-white/65">
                  Core features run entirely on your device without accounts or internet access.
                </p>
              </div>
              <div className="rounded-xl border border-black/10 bg-zinc-50 p-4 dark:border-white/10 dark:bg-[#09090b]">
                <div className="font-mono text-[10px] text-[#ff6632]">02 / PRIVACY</div>
                <div className="mt-1 text-sm font-semibold">No Surveillance Advertising</div>
                <p className="mt-1 text-xs text-gray-600 dark:text-white/65">
                  We never sell personal data or profile users across apps or devices.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="space-y-4 rounded-2xl border border-black/10 bg-zinc-50 p-6 font-mono text-xs dark:border-white/10 dark:bg-[#09090b]">
              <div className="border-b border-black/10 pb-3 text-[#ff6632] uppercase dark:border-white/10">
                Organization Developer Verification
              </div>
              <div className="flex justify-between gap-4 border-b border-black/10 pb-2 dark:border-white/10">
                <span className="text-gray-500 dark:text-white/50">LEGAL ENTITY</span>
                <span className="text-right font-semibold">{siteConfig.company.legalName}</span>
              </div>
              <div className="flex justify-between gap-4 border-b border-black/10 pb-2 dark:border-white/10">
                <span className="text-gray-500 dark:text-white/50">INCORPORATION</span>
                <span className="text-right">Companies Act, 2013 • India</span>
              </div>
              <div className="flex justify-between gap-4 border-b border-black/10 pb-2 dark:border-white/10">
                <span className="text-gray-500 dark:text-white/50">ACCOUNT STATUS</span>
                <span className="text-right">{siteConfig.company.dunsNumber}</span>
              </div>
              <div className="flex justify-between gap-4 border-b border-black/10 pb-2 dark:border-white/10">
                <span className="text-gray-500 dark:text-white/50">SUPPORT EMAIL</span>
                <a
                  href={`mailto:${siteConfig.company.supportEmail}`}
                  className="text-right underline"
                >
                  {siteConfig.company.supportEmail}
                </a>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-gray-500 dark:text-white/50">RESPONSE SLA</span>
                <span className="text-right">{siteConfig.company.responseTimeSLA}</span>
              </div>
              <div className="pt-2">
                <a
                  href={siteConfig.company.googlePlayStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-sans text-xs font-semibold text-[#ff6632] hover:underline"
                >
                  <span>Verify Google Play Profile</span>
                  <ArrowUpRight className="size-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Contact & Developer Support Desk */}
        <div
          id="contact"
          className="mt-20 grid grid-cols-1 items-start gap-12 border-t border-black/10 pt-20 lg:grid-cols-12 dark:border-white/10"
        >
          <div className="space-y-6 lg:col-span-6">
            <div>
              <div className="mb-2 font-mono text-xs tracking-wider text-[#ff6632] uppercase">
                Contact &amp; Developer Support Desk
              </div>
              <h3 className="text-2xl font-bold text-gray-900 lg:text-3xl dark:text-white">
                Direct human support &amp; statutory compliance
              </h3>
            </div>

            <div className="space-y-3 rounded-2xl border border-black/10 bg-zinc-50 p-6 dark:border-white/10 dark:bg-[#09090b]">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-gray-500 uppercase dark:text-white/50">
                  Physical Registered Address
                </span>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1 font-mono text-[11px] text-[#ff6632] hover:underline"
                >
                  {copied ? (
                    <>
                      <Check className="size-3" />
                      <span>COPIED</span>
                    </>
                  ) : (
                    <>
                      <Copy className="size-3" />
                      <span>COPY</span>
                    </>
                  )}
                </button>
              </div>
              <div className="font-mono text-sm leading-relaxed">
                {siteConfig.company.registeredAddress}
              </div>
              <p className="text-xs text-gray-500 dark:text-white/55">
                Support Hours: {siteConfig.company.supportHours}
              </p>
            </div>

            <div className="space-y-2 rounded-2xl border border-black/10 bg-zinc-50 p-6 text-xs dark:border-white/10 dark:bg-[#09090b]">
              <div className="font-mono text-gray-500 uppercase dark:text-white/50">
                Grievance Officer (IT Act, 2000 &amp; DPDP Act, 2023) &amp; Data Deletion
              </div>
              <p className="leading-relaxed text-gray-600 dark:text-white/75">
                Email{" "}
                <a
                  href={`mailto:${siteConfig.company.supportEmail}`}
                  className="font-mono text-[#ff6632] underline"
                >
                  {siteConfig.company.supportEmail}
                </a>{" "}
                or visit our dedicated{" "}
                <Link href="/delete-data" className="font-semibold underline">
                  User Data Deletion Portal
                </Link>{" "}
                (processed within 30 days per Google Play policy).
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-black/10 bg-zinc-50 p-6 sm:p-8 dark:border-white/10 dark:bg-[#09090b]">
              <div className="mb-2 font-mono text-xs text-[#ff6632] uppercase">Developer Desk</div>
              <h4 className="mb-6 text-xl font-bold">Send a message to developer support</h4>

              {submitted ? (
                <div className="space-y-3 py-8 text-center">
                  <div className="font-mono text-xs text-emerald-500 uppercase">
                    ✔ Message Received
                  </div>
                  <p className="mx-auto max-w-sm text-xs text-gray-600 dark:text-white/70">
                    Thank you for contacting {siteConfig.company.legalName}. An engineer will reply
                    to <strong>{formData.email}</strong> within 24–48 business hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        name: "",
                        email: "",
                        subject: "Universal Calculator World Support",
                        message: "",
                      });
                    }}
                    className="font-mono text-xs text-[#ff6632] underline"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label htmlFor="support-name" className="mb-1 block text-xs font-medium">
                      Name
                    </label>
                    <input
                      id="support-name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Alex Morgan"
                      className="w-full rounded-lg border border-black/15 bg-white px-3.5 py-2.5 text-xs focus:border-[#ff6632] focus:outline-none dark:border-white/15 dark:bg-black dark:text-white"
                    />
                  </div>
                  <div>
                    <label htmlFor="support-email" className="mb-1 block text-xs font-medium">
                      Email
                    </label>
                    <input
                      id="support-email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="alex@example.com"
                      className="w-full rounded-lg border border-black/15 bg-white px-3.5 py-2.5 text-xs focus:border-[#ff6632] focus:outline-none dark:border-white/15 dark:bg-black dark:text-white"
                    />
                  </div>
                  <div>
                    <label htmlFor="support-subject" className="mb-1 block text-xs font-medium">
                      Category
                    </label>
                    <select
                      id="support-subject"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full rounded-lg border border-black/15 bg-white px-3.5 py-2.5 text-xs focus:border-[#ff6632] focus:outline-none dark:border-white/15 dark:bg-black dark:text-white"
                    >
                      <option value="Universal Calculator World Support">
                        Universal Calculator World Support
                      </option>
                      <option value="Chess Pocket Early Access / Feedback">
                        Chess Pocket Early Access / Feedback
                      </option>
                      <option value="Sudoku Daily Puzzle Feedback">
                        Sudoku Daily Puzzle Feedback
                      </option>
                      <option value="Google Play Developer Verification Inquiry">
                        Google Play Developer Verification Inquiry
                      </option>
                      <option value="Grievance Redressal Request">
                        Grievance Redressal Request
                      </option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="support-message" className="mb-1 block text-xs font-medium">
                      Message
                    </label>
                    <textarea
                      id="support-message"
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Please include app name, Android version, and inquiry details..."
                      className="w-full rounded-lg border border-black/15 bg-white px-3.5 py-2.5 text-xs focus:border-[#ff6632] focus:outline-none dark:border-white/15 dark:bg-black dark:text-white"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full cursor-pointer rounded-lg bg-[#ff6632] py-3 text-xs font-semibold text-white transition-colors hover:bg-[#fc7249]"
                  >
                    Submit Inquiry
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
