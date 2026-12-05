import React from "react";
import { motion } from "framer-motion";
import { PlusCircle, Share2, UsersRound, ArrowRight } from "lucide-react";

const STEPS = [
  {
    step: "01",
    title: "Create a Space",
    description:
      "Type your name and click once to open a fresh private room — no account or install required.",
    icon: PlusCircle,
    accent: "text-brand-300 bg-brand-500/15 border-brand-400/25",
    preview: (
      <div className="mt-5 p-3.5 rounded-2xl bg-surface-950/80 border border-white/[0.08] space-y-2">
        <div className="flex items-center justify-between text-xs text-slate-400">
          <span>Display name</span>
          <span className="text-brand-300 font-medium">Instant setup</span>
        </div>
        <div className="px-3 py-2 rounded-lg bg-white/[0.05] text-xs font-medium text-white">
          Maya Patel
        </div>
      </div>
    ),
  },
  {
    step: "02",
    title: "Share Your Link",
    description:
      "Copy your unique 6-digit invite code or direct room link and drop it into chat, email, or class notes.",
    icon: Share2,
    accent: "text-sky-300 bg-sky-500/15 border-sky-400/25",
    preview: (
      <div className="mt-5 p-3.5 rounded-2xl bg-surface-950/80 border border-white/[0.08] flex items-center justify-between gap-2">
        <div>
          <p className="text-[11px] text-slate-400">Invite code</p>
          <p className="font-mono text-sm font-bold text-white tracking-widest">
            482 910
          </p>
        </div>
        <span className="px-2.5 py-1 rounded-lg bg-sky-500/15 border border-sky-400/25 text-sky-200 text-xs font-semibold">
          Copied!
        </span>
      </div>
    ),
  },
  {
    step: "03",
    title: "Build Together Live",
    description:
      "Write side by side, switch languages together, and press run to see live results appear for everyone.",
    icon: UsersRound,
    accent: "text-violet-300 bg-violet-500/15 border-violet-400/25",
    preview: (
      <div className="mt-5 p-3.5 rounded-2xl bg-surface-950/80 border border-white/[0.08] flex items-center justify-between gap-2">
        <div className="flex -space-x-2">
          <span className="w-7 h-7 rounded-full bg-teal-400 text-slate-950 text-xs font-bold flex items-center justify-center ring-2 ring-surface-950">
            M
          </span>
          <span className="w-7 h-7 rounded-full bg-sky-400 text-slate-950 text-xs font-bold flex items-center justify-center ring-2 ring-surface-950">
            L
          </span>
          <span className="w-7 h-7 rounded-full bg-violet-400 text-slate-950 text-xs font-bold flex items-center justify-center ring-2 ring-surface-950">
            P
          </span>
        </div>
        <span className="text-xs font-semibold text-emerald-400">
          3 people building live
        </span>
      </div>
    ),
  },
];

const HowItWorks: React.FC = () => {
  return (
    <section id="how-it-works" className="relative py-20 sm:py-28 scroll-mt-24">
      {/* Subtle section divider glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="max-w-2xl mx-auto text-center mb-12 sm:mb-16">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/[0.06] border border-white/10 text-brand-300 text-xs font-semibold uppercase tracking-wider mb-4">
            How It Works
          </span>
          <h2 className="font-display font-bold tracking-tight text-white text-[clamp(1.75rem,3.6vw,2.85rem)] leading-tight">
            From zero to collaborating in three simple steps
          </h2>
          <p className="mt-4 text-slate-400 text-base sm:text-lg leading-relaxed">
            No complex downloads or sign-in screens. Anyone can start a shared session in
            under ten seconds.
          </p>
        </div>

        {/* 3-Step Progression */}
        <div className="relative grid grid-cols-1 lg:grid-cols-3 gap-6">
          {STEPS.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: index * 0.1 }}
                className="relative glass-card rounded-3xl p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div
                      className={`w-12 h-12 rounded-2xl border flex items-center justify-center ${item.accent}`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="font-mono text-xs font-bold tracking-widest text-slate-500 px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/[0.07]">
                      STEP {item.step}
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-base text-slate-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {item.preview}

                {/* Connecting arrow indicator on desktop between cards */}
                {index < STEPS.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="hidden lg:flex items-center justify-center w-8 h-8 rounded-full bg-surface-900 border border-white/15 text-brand-300 absolute -right-4 top-1/2 -translate-y-1/2 z-20 shadow-lg"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
