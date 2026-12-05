import React, { useRef, useState, useEffect } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { Play, Check, Copy, Sparkles, Terminal, Users } from "lucide-react";

const LIVE_FRAMES = [
  {
    typedLine: '  const greeting = "Hey team, ready to build!";',
    mayaLine: 3,
    liamLine: 6,
    priyaLine: 2,
    status: "Maya is typing...",
    output: 'Hey team, ready to build!\nScore boosted: 100%',
  },
  {
    typedLine: '  const greeting = "Welcome to our live study room!";',
    mayaLine: 4,
    liamLine: 5,
    priyaLine: 3,
    status: "Liam highlighted line 5",
    output: 'Welcome to our live study room!\n3 friends connected live',
  },
  {
    typedLine: '  const greeting = "Let\'s solve this together!";',
    mayaLine: 3,
    liamLine: 7,
    priyaLine: 4,
    status: "Priya ran the workspace",
    output: "Let's solve this together!\nAll ideas tested in 1 second",
  },
];

const Hero3DWorkspace: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [frameIndex, setFrameIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  // Smooth spring-driven mouse-tilt physics for desktop pointer interaction
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 140, damping: 20, mass: 0.5 });
  const smoothY = useSpring(mouseY, { stiffness: 140, damping: 20, mass: 0.5 });

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [8, -8]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);
  const sheenX = useTransform(smoothX, [-0.5, 0.5], ["15%", "85%"]);
  const sheenY = useTransform(smoothY, [-0.5, 0.5], ["15%", "85%"]);

  useEffect(() => {
    const interval = setInterval(() => {
      setFrameIndex((prev) => (prev + 1) % LIVE_FRAMES.length);
    }, 3600);
    return () => clearInterval(interval);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const handleCopyCode = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const activeFrame = LIVE_FRAMES[frameIndex];

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full max-w-full perspective-1400 py-2 sm:py-6 lg:px-6"
    >
      {/* Ambient radial light behind 3D stage */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 rounded-3xl bg-gradient-to-tr from-brand-500/25 via-sky-500/15 to-indigo-500/20 blur-3xl opacity-80"
      />

      {/* Interactive 3D Tilt Stage */}
      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        initial={{ opacity: 0, y: 24, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="relative preserve-3d w-full"
      >
        {/* Main Floating Glassmorphic Workspace Card */}
        <div className="relative glass-panel rounded-2xl sm:rounded-3xl overflow-hidden border border-white/[0.12]">
          {/* Dynamic Pointer Specular Sheen */}
          <motion.div
            aria-hidden="true"
            style={{
              background: useTransform(
                [sheenX, sheenY],
                ([x, y]) =>
                  `radial-gradient(420px circle at ${x} ${y}, rgba(45, 212, 191, 0.14), transparent 65%)`
              ),
            }}
            className="pointer-events-none absolute inset-0 z-10 hidden lg:block"
          />

          {/* Top Workspace Window Bar */}
          <div className="relative z-20 flex flex-wrap items-center justify-between gap-2 px-4 sm:px-5 py-3.5 border-b border-white/[0.08] bg-white/[0.02]">
            <div className="flex items-center gap-3 min-w-0">
              <div className="flex items-center gap-1.5 shrink-0">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-400/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
              </div>
              <div className="flex items-center gap-2 text-xs font-medium text-slate-300 truncate">
                <span className="inline-block w-2 h-2 rounded-full bg-brand-400 animate-pulse shrink-0" />
                <span className="truncate">team-project.js</span>
              </div>
            </div>

            {/* Active Collaborator Avatars */}
            <div className="flex items-center gap-2.5 shrink-0">
              <div className="flex -space-x-2">
                <span
                  title="Maya"
                  className="w-7 h-7 rounded-full bg-teal-400 text-slate-950 font-bold text-xs flex items-center justify-center ring-2 ring-surface-900"
                >
                  M
                </span>
                <span
                  title="Liam"
                  className="w-7 h-7 rounded-full bg-sky-400 text-slate-950 font-bold text-xs flex items-center justify-center ring-2 ring-surface-900"
                >
                  L
                </span>
                <span
                  title="Priya"
                  className="w-7 h-7 rounded-full bg-violet-400 text-slate-950 font-bold text-xs flex items-center justify-center ring-2 ring-surface-900"
                >
                  P
                </span>
              </div>

              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-brand-500/20 border border-brand-400/30 text-brand-200 text-xs font-semibold">
                <Play className="w-3 h-3 fill-current" />
                <span>Run</span>
              </span>
            </div>
          </div>

          {/* Code Canvas Area with Live Animated Multi-User Cursors */}
          <div className="relative z-20 p-4 sm:p-6 font-mono text-[12px] sm:text-[13px] leading-relaxed overflow-hidden">
            <div className="space-y-2">
              {/* Line 1 */}
              <div className="flex items-start gap-3">
                <span className="w-5 text-right text-slate-600 select-none shrink-0">1</span>
                <p className="text-slate-400 break-words min-w-0">
                  <span className="text-slate-500">// Everyone edits the same space live</span>
                </p>
              </div>

              {/* Line 2 */}
              <div className="flex items-start gap-3 relative">
                <span className="w-5 text-right text-slate-600 select-none shrink-0">2</span>
                <p className="text-slate-200 break-words min-w-0">
                  <span className="text-violet-400">function</span>{" "}
                  <span className="text-sky-300">celebrateProgress</span>
                  <span className="text-slate-400">(team) {"{"}</span>
                </p>
                {activeFrame.priyaLine === 2 && (
                  <motion.span
                    layoutId="priya-cursor"
                    transition={{ type: "spring", stiffness: 260, damping: 24 }}
                    className="hidden sm:inline-flex items-center gap-1 ml-2 px-2 py-0.5 rounded-md bg-violet-400 text-slate-950 font-sans text-[11px] font-bold shadow-md shrink-0"
                  >
                    Priya
                  </motion.span>
                )}
              </div>

              {/* Line 3 — Active Live Typing Highlight (Maya) */}
              <div className="flex items-start gap-3 relative rounded-lg bg-teal-400/[0.08] border border-teal-400/20 px-2 py-1 -mx-2">
                <span className="w-5 text-right text-teal-400/70 select-none shrink-0">3</span>
                <div className="flex flex-wrap items-center gap-1.5 min-w-0 flex-1">
                  <motion.span
                    key={frameIndex}
                    initial={{ opacity: 0.4 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.35 }}
                    className="text-teal-200 break-all sm:break-words"
                  >
                    {activeFrame.typedLine}
                  </motion.span>
                  <span className="inline-flex items-center">
                    <span className="w-0.5 h-4 bg-teal-400 animate-pulse" />
                    <span className="ml-1 px-1.5 py-0.5 rounded bg-teal-400 text-slate-950 font-sans text-[10px] font-bold leading-none">
                      Maya
                    </span>
                  </span>
                </div>
              </div>

              {/* Line 4 */}
              <div className="flex items-start gap-3">
                <span className="w-5 text-right text-slate-600 select-none shrink-0">4</span>
                <p className="text-slate-200 break-words min-w-0">
                  {"  "}
                  <span className="text-sky-300">console</span>.
                  <span className="text-amber-300">log</span>
                  <span className="text-slate-400">(greeting);</span>
                </p>
              </div>

              {/* Line 5 — Highlighted Selection by Liam */}
              <div className="flex items-start gap-3 relative rounded-lg bg-sky-400/[0.08] border border-sky-400/20 px-2 py-1 -mx-2">
                <span className="w-5 text-right text-sky-400/70 select-none shrink-0">5</span>
                <div className="flex flex-wrap items-center gap-1.5 min-w-0 flex-1">
                  <span className="text-slate-200 break-words">
                    {"  "}
                    <span className="text-violet-400">return</span>{" "}
                    <span className="text-emerald-300">`Score boosted: 100%`</span>;
                  </span>
                  <span className="inline-flex items-center">
                    <span className="w-0.5 h-4 bg-sky-400 animate-pulse" />
                    <span className="ml-1 px-1.5 py-0.5 rounded bg-sky-400 text-slate-950 font-sans text-[10px] font-bold leading-none">
                      Liam
                    </span>
                  </span>
                </div>
              </div>

              {/* Line 6 */}
              <div className="flex items-start gap-3">
                <span className="w-5 text-right text-slate-600 select-none shrink-0">6</span>
                <p className="text-slate-400">{"}"}</p>
              </div>

              {/* Line 7 */}
              <div className="flex items-start gap-3">
                <span className="w-5 text-right text-slate-600 select-none shrink-0">7</span>
                <p className="text-slate-200 break-words min-w-0">
                  <span className="text-sky-300">celebrateProgress</span>
                  <span className="text-slate-400">([</span>
                  <span className="text-amber-200">"Maya"</span>,{" "}
                  <span className="text-amber-200">"Liam"</span>,{" "}
                  <span className="text-amber-200">"Priya"</span>
                  <span className="text-slate-400">]);</span>
                </p>
              </div>
            </div>

            {/* Bottom Live Activity Bar */}
            <div className="mt-5 pt-3.5 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-2 font-sans text-xs">
              <div className="flex items-center gap-2 text-slate-300">
                <Sparkles className="w-3.5 h-3.5 text-brand-400 shrink-0" />
                <span>{activeFrame.status}</span>
              </div>
              <div className="flex items-center gap-2 text-slate-400">
                <span className="px-2 py-0.5 rounded-md bg-white/[0.05] border border-white/[0.08] text-slate-300">
                  JavaScript
                </span>
                <span className="text-emerald-400 font-medium">Synced Live</span>
              </div>
            </div>
          </div>
        </div>

        {/*
          Layered 3D Satellite Cards:
          - On mobile/tablet (< lg): stacked cleanly in a 2-column responsive grid below the main card (zero overlap, zero clipping!).
          - On large desktop (lg+): elevated in 3D space (translateZ) with safe bounded offsets inside the padded container.
        */}
        <div
          style={{ transform: "translateZ(42px)" }}
          className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 lg:mt-4"
        >
          {/* Satellite Card 1: Instant 6-Digit Room Invite */}
          <div className="glass-card rounded-2xl p-3.5 sm:p-4 flex items-center justify-between gap-3 shadow-xl">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-brand-500/15 border border-brand-400/25 flex items-center justify-center shrink-0">
                <Users className="w-4 h-4 text-brand-300" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] uppercase tracking-wider text-slate-400 font-medium">
                  Room Invite Code
                </p>
                <p className="font-mono text-sm sm:text-base font-semibold text-white tracking-widest">
                  482 910
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={handleCopyCode}
              aria-label="Copy example room code"
              className="inline-flex items-center gap-1.5 px-3.5 min-h-[44px] rounded-xl bg-white/[0.07] hover:bg-white/[0.12] border border-white/10 text-xs font-medium text-slate-200 transition-colors shrink-0"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-emerald-300">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>

          {/* Satellite Card 2: Shared Live Result Panel */}
          <div className="glass-card rounded-2xl p-3.5 sm:p-4 shadow-xl">
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-200">
                <Terminal className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>Shared Output</span>
              </div>
              <span className="text-[11px] text-emerald-400 font-medium">Live for all</span>
            </div>
            <motion.pre
              key={frameIndex}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="font-mono text-[11px] sm:text-xs text-emerald-300/95 whitespace-pre-wrap break-words leading-snug"
            >
              {activeFrame.output}
            </motion.pre>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Hero3DWorkspace;
