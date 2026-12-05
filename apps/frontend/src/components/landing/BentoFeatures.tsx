import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Link2,
  MousePointerClick,
  Play,
  Globe2,
  Eye,
  ShieldCheck,
  Check,
  Copy,
} from "lucide-react";

const LANGUAGES = [
  { name: "JavaScript", accent: "from-amber-400/20 to-amber-500/5 border-amber-400/30 text-amber-200" },
  { name: "Python", accent: "from-sky-400/20 to-sky-500/5 border-sky-400/30 text-sky-200" },
  { name: "C++", accent: "from-blue-400/20 to-blue-500/5 border-blue-400/30 text-blue-200" },
  { name: "Java", accent: "from-orange-400/20 to-orange-500/5 border-orange-400/30 text-orange-200" },
  { name: "Go", accent: "from-cyan-400/20 to-cyan-500/5 border-cyan-400/30 text-cyan-200" },
  { name: "Rust", accent: "from-rose-400/20 to-rose-500/5 border-rose-400/30 text-rose-200" },
];

const BentoFeatures: React.FC = () => {
  const [copiedDemo, setCopiedDemo] = useState(false);
  const [selectedLang, setSelectedLang] = useState("Python");

  const handleCopyInvite = () => {
    setCopiedDemo(true);
    setTimeout(() => setCopiedDemo(false), 1800);
  };

  return (
    <section id="features" className="relative py-20 sm:py-28 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="max-w-2xl mx-auto text-center mb-12 sm:mb-16">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/[0.06] border border-white/10 text-brand-300 text-xs font-semibold uppercase tracking-wider mb-4">
            Built For Effortless Teamwork
          </span>
          <h2 className="font-display font-bold tracking-tight text-white text-[clamp(1.75rem,3.6vw,2.85rem)] leading-tight">
            Everything you need to create together, with zero friction
          </h2>
          <p className="mt-4 text-slate-400 text-base sm:text-lg leading-relaxed">
            Skip the messy setup and endless screen-sharing. CollabSpace keeps everyone
            focused on building, learning, and solving problems together.
          </p>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-4 sm:gap-5">
          {/* Card 1: Instant Link & 6-Digit Room Sharing (7 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="md:col-span-6 lg:col-span-7 glass-card rounded-3xl p-6 sm:p-8 flex flex-col justify-between gap-6 group relative overflow-hidden"
          >
            <div className="pointer-events-none absolute -top-20 -right-20 w-56 h-56 rounded-full bg-brand-500/15 blur-3xl opacity-60 group-hover:opacity-100 transition-opacity duration-500" />

            <div className="relative z-10">
              <div className="w-11 h-11 rounded-2xl bg-brand-500/15 border border-brand-400/25 flex items-center justify-center mb-5">
                <Link2 className="w-5 h-5 text-brand-300" />
              </div>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                Share a link, start in seconds
              </h3>
              <p className="mt-2.5 text-slate-400 text-sm sm:text-base leading-relaxed max-w-lg">
                No sign-ups, no passwords, and no downloads. Open a room and hand your
                group a simple 6-digit invite code or link — they are in right away.
              </p>
            </div>

            {/* Interactive Mini Invite Preview */}
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 p-4 rounded-2xl bg-surface-950/75 border border-white/[0.08]">
              <div className="min-w-0">
                <p className="text-[11px] uppercase tracking-wider text-slate-400 font-medium">
                  Your private invite code
                </p>
                <p className="font-mono text-lg sm:text-xl font-bold text-white tracking-[0.2em] mt-0.5">
                  584 219
                </p>
              </div>
              <button
                type="button"
                onClick={handleCopyInvite}
                className="inline-flex items-center gap-2 px-4 min-h-[44px] rounded-xl bg-brand-500/15 hover:bg-brand-500/25 border border-brand-400/30 text-brand-200 text-sm font-semibold transition-colors"
              >
                {copiedDemo ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span>Invite Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>Copy Invite</span>
                  </>
                )}
              </button>
            </div>
          </motion.div>

          {/* Card 2: Live Cursors & Presence (5 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.05 }}
            className="md:col-span-6 lg:col-span-5 glass-card rounded-3xl p-6 sm:p-8 flex flex-col justify-between gap-6 group relative overflow-hidden"
          >
            <div className="pointer-events-none absolute -bottom-16 -right-16 w-48 h-48 rounded-full bg-sky-500/15 blur-3xl opacity-60 group-hover:opacity-100 transition-opacity duration-500" />

            <div className="relative z-10">
              <div className="w-11 h-11 rounded-2xl bg-sky-500/15 border border-sky-400/25 flex items-center justify-center mb-5">
                <MousePointerClick className="w-5 h-5 text-sky-300" />
              </div>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                See everyone working live
              </h3>
              <p className="mt-2.5 text-slate-400 text-sm sm:text-base leading-relaxed">
                Watch edits appear word for word and always know who is in your room with
                a live participant list.
              </p>
            </div>

            {/* Mini Animated Presence Pills */}
            <div className="relative z-10 flex flex-wrap items-center gap-2.5 pt-2">
              {[
                { name: "Maya", dot: "bg-teal-400", bg: "bg-teal-400/10 border-teal-400/25 text-teal-200" },
                { name: "Liam", dot: "bg-sky-400", bg: "bg-sky-400/10 border-sky-400/25 text-sky-200" },
                { name: "Priya", dot: "bg-violet-400", bg: "bg-violet-400/10 border-violet-400/25 text-violet-200" },
              ].map((person) => (
                <div
                  key={person.name}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full border text-xs font-semibold ${person.bg}`}
                >
                  <span className={`w-2 h-2 rounded-full ${person.dot} animate-pulse`} />
                  <span>{person.name} is editing</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Card 3: Run & See Results Together (5 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="md:col-span-6 lg:col-span-5 glass-card rounded-3xl p-6 sm:p-8 flex flex-col justify-between gap-6 group relative overflow-hidden"
          >
            <div className="pointer-events-none absolute -top-16 -left-16 w-48 h-48 rounded-full bg-emerald-500/15 blur-3xl opacity-60 group-hover:opacity-100 transition-opacity duration-500" />

            <div className="relative z-10">
              <div className="w-11 h-11 rounded-2xl bg-emerald-500/15 border border-emerald-400/25 flex items-center justify-center mb-5">
                <Play className="w-5 h-5 text-emerald-300" />
              </div>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                One click to test ideas together
              </h3>
              <p className="mt-2.5 text-slate-400 text-sm sm:text-base leading-relaxed">
                Add custom test inputs, hit run, and watch the exact same output pop up on
                everyone's screen at once.
              </p>
            </div>

            <div className="relative z-10 p-3.5 rounded-2xl bg-surface-950/75 border border-emerald-500/20 font-mono text-xs text-emerald-300">
              <div className="flex items-center justify-between text-[11px] font-sans text-slate-400 mb-1.5">
                <span>Live Result</span>
                <span className="text-emerald-400 font-medium">Shared with room</span>
              </div>
              <p>&gt; Hello from CollabSpace!</p>
              <p className="text-slate-400">&gt; Test completed cleanly</p>
            </div>
          </motion.div>

          {/* Card 4: 6 Popular Languages Built In (7 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="md:col-span-6 lg:col-span-7 glass-card rounded-3xl p-6 sm:p-8 flex flex-col justify-between gap-6 group relative overflow-hidden"
          >
            <div className="pointer-events-none absolute -bottom-20 -right-10 w-60 h-60 rounded-full bg-indigo-500/15 blur-3xl opacity-60 group-hover:opacity-100 transition-opacity duration-500" />

            <div className="relative z-10">
              <div className="w-11 h-11 rounded-2xl bg-indigo-500/15 border border-indigo-400/25 flex items-center justify-center mb-5">
                <Globe2 className="w-5 h-5 text-indigo-300" />
              </div>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                Six popular languages ready out of the box
              </h3>
              <p className="mt-2.5 text-slate-400 text-sm sm:text-base leading-relaxed max-w-xl">
                Switch languages anytime with one click — your whole room switches together
                automatically, so nobody gets left behind.
              </p>
            </div>

            {/* Interactive Language Chips */}
            <div className="relative z-10 flex flex-wrap gap-2.5">
              {LANGUAGES.map((lang) => {
                const isActive = selectedLang === lang.name;
                return (
                  <button
                    key={lang.name}
                    type="button"
                    onClick={() => setSelectedLang(lang.name)}
                    className={`px-4 min-h-[44px] rounded-xl text-sm font-semibold border transition-all duration-200 ${
                      isActive
                        ? `bg-gradient-to-br ${lang.accent} scale-[1.03] shadow-lg`
                        : "bg-white/[0.04] border-white/10 text-slate-300 hover:bg-white/[0.08]"
                    }`}
                  >
                    {lang.name}
                  </button>
                );
              })}
            </div>
          </motion.div>

          {/* Card 5: Distraction-Free Workspace (6 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.12 }}
            className="md:col-span-3 lg:col-span-6 glass-card rounded-3xl p-6 sm:p-8 group relative overflow-hidden"
          >
            <div className="w-11 h-11 rounded-2xl bg-violet-500/15 border border-violet-400/25 flex items-center justify-center mb-5">
              <Eye className="w-5 h-5 text-violet-300" />
            </div>
            <h3 className="font-display text-xl font-bold text-white">
              Calm, distraction-free workspace
            </h3>
            <p className="mt-2.5 text-slate-400 text-sm sm:text-base leading-relaxed">
              Designed with a comfortable dark look, clear color highlighting, and clean
              side-by-side panels so you can focus on great ideas instead of cluttered menus.
            </p>
          </motion.div>

          {/* Card 6: Works Anywhere + Safe Private Runs (6 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.14 }}
            className="md:col-span-3 lg:col-span-6 glass-card rounded-3xl p-6 sm:p-8 group relative overflow-hidden"
          >
            <div className="w-11 h-11 rounded-2xl bg-amber-500/15 border border-amber-400/25 flex items-center justify-center mb-5">
              <ShieldCheck className="w-5 h-5 text-amber-300" />
            </div>
            <h3 className="font-display text-xl font-bold text-white">
              Works anywhere, safe every time
            </h3>
            <p className="mt-2.5 text-slate-400 text-sm sm:text-base leading-relaxed">
              Open CollabSpace on any laptop, desktop, or tablet browser. Every test run
              happens in its own clean, private space so you can experiment freely.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default BentoFeatures;
