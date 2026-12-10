import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  PlayCircle,
  Sparkles,
  CheckCircle2,
  Hash,
  Loader2,
  Moon,
  X,
} from "lucide-react";
import Hero3DWorkspace from "./Hero3DWorkspace";
import {
  checkBackendAvailability,
  SERVER_SLEEP_MESSAGE,
} from "../../utils/serverHealth";

const HeroSection: React.FC = () => {
  const [quickCode, setQuickCode] = useState("");
  const [checkingAction, setCheckingAction] = useState<"start" | "join" | null>(
    null
  );
  const [offlineNotice, setOfflineNotice] = useState<string | null>(null);
  const navigate = useNavigate();

  const navigateIfAwake = async (targetPath: string, action: "start" | "join") => {
    if (checkingAction) return;
    setOfflineNotice(null);
    setCheckingAction(action);

    const isAwake = await checkBackendAvailability(4500);
    setCheckingAction(null);

    if (isAwake) {
      navigate(targetPath);
    } else {
      setOfflineNotice(SERVER_SLEEP_MESSAGE);
    }
  };

  const handleStartCollaborating = () => {
    void navigateIfAwake("/room", "start");
  };

  const handleQuickJoin = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = quickCode.replace(/\D/g, "").slice(0, 6);
    const targetPath = cleaned.length === 6 ? `/${cleaned}` : "/join";
    void navigateIfAwake(targetPath, "join");
  };

  return (
    <section
      id="top"
      className="relative pt-28 sm:pt-32 lg:pt-36 pb-16 sm:pb-24 overflow-hidden"
    >
      {/* Ambient Background Lighting & Subtle Grid */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-60 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[780px] max-w-[120vw] h-[460px] rounded-full bg-brand-500/20 blur-[130px] animate-pulse-slow" />
        <div className="absolute top-32 -right-24 w-[420px] h-[420px] rounded-full bg-blue-600/15 blur-[120px]" />
        <div className="absolute top-48 -left-24 w-[360px] h-[360px] rounded-full bg-indigo-500/10 blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Crisp Copy & Primary Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="lg:col-span-6 text-left"
          >
            {/* Subtle Announcement Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.06] border border-white/[0.1] text-xs sm:text-sm font-medium text-brand-200 mb-6 max-w-full">
              <Sparkles className="w-3.5 h-3.5 text-brand-400 shrink-0" />
              <span className="truncate">No sign-up needed &middot; Free in your browser</span>
            </div>

            {/* Bold Flagship Headline (7 words, fluid responsive scaling) */}
            <h1 className="font-display font-extrabold tracking-tight text-white leading-[1.08] text-[clamp(2.25rem,5vw,3.85rem)]">
              Create, learn, and build{" "}
              <span className="bg-gradient-to-r from-brand-300 via-sky-300 to-indigo-300 bg-clip-text text-transparent">
                together — live.
              </span>
            </h1>

            {/* Clear Everyday Subheading */}
            <p className="mt-5 text-base sm:text-lg text-slate-300/90 leading-relaxed max-w-xl">
              Open a shared space in one click, send a simple 6-digit invite code, and watch
              everyone write, test ideas, and see live results side by side.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <button
                type="button"
                onClick={handleStartCollaborating}
                disabled={checkingAction !== null}
                className="group inline-flex items-center justify-center gap-2.5 px-6 min-h-[52px] rounded-xl font-semibold text-base text-slate-950 bg-gradient-to-r from-brand-400 via-brand-500 to-sky-400 hover:brightness-110 shadow-[0_0_32px_-6px_rgba(1,201,179,0.6)] transition-all duration-200 active:scale-[0.98] disabled:opacity-75 disabled:cursor-wait"
              >
                {checkingAction === "start" ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Connecting...</span>
                  </>
                ) : (
                  <>
                    <span>Start Collaborating Free</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </>
                )}
              </button>

              <a
                href="#how-it-works"
                className="inline-flex items-center justify-center gap-2 px-6 min-h-[52px] rounded-xl font-semibold text-base text-slate-100 bg-white/[0.06] hover:bg-white/[0.1] border border-white/10 transition-colors"
              >
                <PlayCircle className="w-5 h-5 text-brand-300" />
                <span>See How It Works</span>
              </a>
            </div>

            {/* Quick Join with 6-Digit Room Code */}
            <form
              onSubmit={handleQuickJoin}
              className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 max-w-md"
            >
              <div className="relative flex-1">
                <Hash className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  value={quickCode}
                  onChange={(e) => setQuickCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
                  placeholder="Have a 6-digit room code?"
                  aria-label="Enter 6-digit room code"
                  className="w-full min-h-[46px] pl-10 pr-4 rounded-xl bg-surface-900/90 border border-white/10 text-sm text-white placeholder:text-slate-500 font-mono focus:outline-none focus:ring-2 focus:ring-brand-400/60 focus:border-brand-400/50 transition"
                />
              </div>
              <button
                type="submit"
                disabled={checkingAction !== null}
                className="inline-flex items-center justify-center gap-2 px-4 min-h-[46px] rounded-xl bg-white/[0.08] hover:bg-white/[0.14] border border-white/10 text-sm font-semibold text-white transition-colors shrink-0 disabled:opacity-75 disabled:cursor-wait"
              >
                {checkingAction === "join" ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Checking...</span>
                  </>
                ) : (
                  <span>Join Room</span>
                )}
              </button>
            </form>

            {/* Graceful EC2 Sleep-Mode Status Banner */}
            <AnimatePresence>
              {offlineNotice && (
                <motion.div
                  role="status"
                  aria-live="polite"
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="mt-4 max-w-xl flex items-start gap-3 p-3.5 rounded-xl bg-amber-500/10 border border-amber-400/30 text-amber-100 text-xs sm:text-sm leading-relaxed"
                >
                  <Moon className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
                  <p className="flex-1">{offlineNotice}</p>
                  <button
                    type="button"
                    onClick={() => setOfflineNotice(null)}
                    aria-label="Dismiss server status notice"
                    className="p-1 rounded-lg text-amber-200/70 hover:text-amber-100 hover:bg-amber-400/10 transition-colors shrink-0"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Clean Trust Micro-Highlights */}
            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-brand-400 shrink-0" />
                Instant room links
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-brand-400 shrink-0" />
                6 popular languages
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-brand-400 shrink-0" />
                Run &amp; see results live
              </span>
            </div>
          </motion.div>

          {/* Right Column: Interactive 3D Workspace Centerpiece */}
          <div className="lg:col-span-6 w-full min-w-0">
            <Hero3DWorkspace />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
