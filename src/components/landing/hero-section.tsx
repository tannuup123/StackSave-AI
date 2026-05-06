"use client";

import { motion } from "framer-motion";

/* ── Animation config ── */
const fadeUp = (delay: number = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: [0.21, 0.47, 0.32, 0.98] },
});

const stagger = {
  animate: { transition: { staggerChildren: 0.08 } },
};

const statItem = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

/* ── Stats data ── */
const stats = [
  {
    value: "$2.4M+",
    label: "AI spend audited",
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path
          d="M10 2V18M6 6H12C13.1046 6 14 6.89543 14 8C14 9.10457 13.1046 10 12 10H6M6 10H13C14.1046 10 15 10.8954 15 12C15 13.1046 14.1046 14 13 14H6"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    value: "42%",
    label: "Average savings found",
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path
          d="M3 17L8 12L11 15L17 3"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    value: "240+",
    label: "Startups optimized",
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path
          d="M17 17H3V3"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M15 5L10 10L7 7L3 11"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];

/* ── AI tool logos (text representations) ── */
const tools = ["ChatGPT", "Claude", "Cursor", "Copilot", "Gemini", "Midjourney"];

export default function HeroSection() {
  return (
    <section className="grid-bg relative overflow-hidden">
      {/* ── Animated glow blobs ── */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="animate-float absolute -left-32 top-0 h-[500px] w-[500px] rounded-full bg-violet-600/[0.07] blur-[120px]" />
        <div className="animate-float-delayed absolute -right-32 top-40 h-[400px] w-[400px] rounded-full bg-blue-600/[0.07] blur-[120px]" />
        <div className="animate-float-slow absolute bottom-0 left-1/3 h-[300px] w-[300px] rounded-full bg-cyan-500/[0.05] blur-[100px]" />
      </div>

      {/* ── Hero content ── */}
      <div className="container pb-24 pt-20 md:pb-32 md:pt-28">
        <div className="mx-auto max-w-4xl text-center">
          {/* Badge */}
          <motion.div {...fadeUp(0)} className="mb-8 inline-flex">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-4 py-1.5 text-[13px] font-medium text-slate-300 backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              Now in public beta
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            {...fadeUp(0.1)}
            className="text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl md:text-[64px]"
          >
            Stop overspending
            <br />
            <span className="bg-gradient-to-r from-violet-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
              on AI tools.
            </span>
          </motion.h1>

          {/* Sub-heading */}
          <motion.p
            {...fadeUp(0.2)}
            className="mx-auto mt-6 max-w-xl text-base leading-7 text-slate-400 md:text-lg md:leading-8"
          >
            Audit your AI subscriptions in 2 minutes. Detect overlapping tools,
            unnecessary enterprise plans, and save up to 42% on AI spend.
          </motion.p>

          {/* CTAs */}
          <motion.div
            {...fadeUp(0.3)}
            className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4"
          >
            <a
              href="#audit"
              className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-2xl bg-gradient-to-r from-violet-600 to-violet-500 px-8 py-4 text-sm font-semibold text-white shadow-[0_0_32px_rgba(139,92,246,0.25)] transition-all duration-300 hover:shadow-[0_0_48px_rgba(139,92,246,0.4)] hover:brightness-110"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <span className="relative">Start Free Audit</span>
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                className="relative transition-transform duration-300 group-hover:translate-x-0.5"
              >
                <path
                  d="M6 4L10 8L6 12"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>

            <a
              href="#demo"
              className="group inline-flex items-center justify-center gap-2 rounded-2xl border border-white/[0.08] bg-white/[0.03] px-8 py-4 text-sm font-semibold text-slate-300 backdrop-blur-sm transition-all duration-300 hover:border-white/[0.15] hover:bg-white/[0.06] hover:text-white"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                className="text-slate-400 transition-colors group-hover:text-white"
              >
                <path
                  d="M3 2L13 8L3 14V2Z"
                  fill="currentColor"
                  opacity="0.7"
                />
              </svg>
              View Demo Report
            </a>
          </motion.div>

          {/* Trust strip */}
          <motion.div
            {...fadeUp(0.45)}
            className="mt-14 flex flex-col items-center gap-4"
          >
            <p className="text-xs font-medium uppercase tracking-widest text-slate-500">
              Works with your entire AI stack
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
              {tools.map((tool) => (
                <span
                  key={tool}
                  className="rounded-lg border border-white/[0.06] bg-white/[0.02] px-3 py-1.5 text-[12px] font-medium text-slate-500 transition-colors duration-200 hover:border-white/[0.12] hover:text-slate-300"
                >
                  {tool}
                </span>
              ))}
            </div>
          </motion.div>
        </div>

        {/* ── Stats ── */}
        <motion.div
          variants={stagger}
          initial="initial"
          animate="animate"
          className="mx-auto mt-20 grid max-w-3xl grid-cols-1 gap-4 sm:grid-cols-3 md:gap-6"
        >
          {stats.map((stat) => (
            <motion.div
              key={stat.label}
              variants={statItem}
              className="glass glass-hover group relative rounded-2xl p-6 transition-all duration-300 hover:shadow-[0_0_40px_rgba(139,92,246,0.06)]"
            >
              <div className="mb-3 inline-flex rounded-lg border border-white/[0.06] bg-white/[0.03] p-2 text-violet-400 transition-colors group-hover:text-violet-300">
                {stat.icon}
              </div>
              <div className="text-2xl font-bold tracking-tight text-white md:text-3xl">
                {stat.value}
              </div>
              <div className="mt-1 text-[13px] text-slate-500">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}