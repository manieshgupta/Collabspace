import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ArrowRight, Sparkles, Loader2, Moon, X } from "lucide-react";
import logoSvg from "../../assets/collabspace.svg";
import {
  checkBackendAvailability,
  SERVER_SLEEP_MESSAGE,
} from "../../utils/serverHealth";

const FAQS = [
  {
    q: "Do I need to create an account or sign in?",
    a: "Not at all. Just enter a display name, open a live room, and start collaborating immediately. There are no passwords, sign-up forms, or paywalls in your way.",
  },
  {
    q: "How do I invite friends or teammates to my room?",
    a: "Every room gets its own simple 6-digit invite code and direct link. Share the code or URL with anyone you want to work with, and they can hop right into your live space in seconds.",
  },
  {
    q: "Which languages can we use together?",
    a: "CollabSpace includes six popular languages ready to go: JavaScript, Python, C++, Java, Go, and Rust. Whenever anyone switches languages in the room, it updates automatically for everyone.",
  },
  {
    q: "Can we actually run our work and see the results?",
    a: "Yes! You can enter custom test inputs, click run, and watch the live results appear on every participant's screen at the exact same time.",
  },
  {
    q: "Does everyone need to install software first?",
    a: "No downloads or setup needed. CollabSpace works straight inside any modern browser on laptops, desktops, and tablets.",
  },
  {
    q: "Is it free to open a room?",
    a: "Yes — you can create a live room, invite your study group or teammates, and build together completely free.",
  },
];

const FaqAndCta: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [checkingAction, setCheckingAction] = useState<"start" | "join" | null>(
    null
  );
  const [offlineNotice, setOfflineNotice] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleCtaNavigate = async (targetPath: string, action: "start" | "join") => {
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

  return (
    <>
      {/* Minimal FAQ Section */}
      <section id="faq" className="relative py-20 sm:py-28 scroll-mt-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"
        />

        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-14">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/[0.06] border border-white/10 text-brand-300 text-xs font-semibold uppercase tracking-wider mb-4">
              Common Questions
            </span>
            <h2 className="font-display font-bold tracking-tight text-white text-[clamp(1.75rem,3.6vw,2.65rem)] leading-tight">
              Everything you might be wondering
            </h2>
          </div>

          <div className="space-y-3">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={item.q}
                  className={`rounded-2xl border transition-colors duration-200 overflow-hidden ${
                    isOpen
                      ? "bg-surface-900/90 border-brand-400/35"
                      : "bg-surface-900/45 border-white/[0.08] hover:border-white/15"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4 sm:py-5 min-h-[56px] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-400"
                  >
                    <span className="font-display font-semibold text-base sm:text-lg text-white">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-brand-300" : ""
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22, ease: "easeOut" }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 sm:px-6 pb-5 pt-0 text-sm sm:text-base text-slate-300/90 leading-relaxed">
                          {item.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Final Flagship CTA Banner */}
      <section className="relative py-16 sm:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-3xl overflow-hidden border border-white/15 bg-gradient-to-br from-surface-850 via-surface-900 to-surface-950 p-8 sm:p-12 lg:p-16 text-center shadow-2xl">
            {/* Ambient Glows */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-28 left-1/2 -translate-x-1/2 w-[560px] max-w-[120%] h-64 rounded-full bg-brand-500/25 blur-[110px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 right-8 w-72 h-72 rounded-full bg-blue-500/20 blur-[100px]"
            />

            <div className="relative z-10 max-w-2xl mx-auto">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.07] border border-white/10 text-xs sm:text-sm font-medium text-brand-200 mb-6">
                <Sparkles className="w-4 h-4 text-brand-400" />
                <span>Your shared space is one click away</span>
              </div>

              <h2 className="font-display font-extrabold tracking-tight text-white text-[clamp(1.9rem,4.2vw,3.25rem)] leading-[1.1]">
                Ready to build something together?
              </h2>
              <p className="mt-4 text-slate-300 text-base sm:text-lg leading-relaxed">
                Open a private CollabSpace room in seconds, invite your friends or team
                with a 6-digit code, and start creating live.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5">
                <button
                  type="button"
                  onClick={() => void handleCtaNavigate("/room", "start")}
                  disabled={checkingAction !== null}
                  className="group inline-flex items-center justify-center gap-2.5 px-7 min-h-[54px] rounded-xl font-semibold text-base text-slate-950 bg-gradient-to-r from-brand-400 via-brand-500 to-sky-400 hover:brightness-110 shadow-[0_0_36px_-6px_rgba(1,201,179,0.65)] transition-all duration-200 active:scale-[0.98] disabled:opacity-75 disabled:cursor-wait"
                >
                  {checkingAction === "start" ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Connecting...</span>
                    </>
                  ) : (
                    <>
                      <span>Start Collaborating Free</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => void handleCtaNavigate("/join", "join")}
                  disabled={checkingAction !== null}
                  className="inline-flex items-center justify-center gap-2 px-6 min-h-[54px] rounded-xl font-semibold text-base text-white bg-white/[0.07] hover:bg-white/[0.12] border border-white/15 transition-colors disabled:opacity-75 disabled:cursor-wait"
                >
                  {checkingAction === "join" ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Checking...</span>
                    </>
                  ) : (
                    <span>Join With a Room Code</span>
                  )}
                </button>
              </div>

              <AnimatePresence>
                {offlineNotice && (
                  <motion.div
                    role="status"
                    aria-live="polite"
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                    className="mt-5 mx-auto max-w-xl flex items-start gap-3 p-3.5 rounded-xl bg-amber-500/10 border border-amber-400/30 text-amber-100 text-xs sm:text-sm text-left leading-relaxed"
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
            </div>
          </div>
        </div>
      </section>

      {/* Clean Footer */}
      <footer className="border-t border-white/[0.08] py-10 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2.5">
            <img src={logoSvg} alt="CollabSpace" className="w-6 h-6 object-contain" />
            <span className="font-display font-bold text-base text-white">
              CollabSpace
            </span>
            <span className="text-slate-600">&middot;</span>
            <span className="text-sm text-slate-400">Build together in real time</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-sm text-slate-400">
            <a href="#live-demo" className="inline-flex items-center min-h-[44px] hover:text-white transition-colors">
              Live Preview
            </a>
            <a href="#features" className="inline-flex items-center min-h-[44px] hover:text-white transition-colors">
              Features
            </a>
            <a href="#how-it-works" className="inline-flex items-center min-h-[44px] hover:text-white transition-colors">
              How It Works
            </a>
            <a href="#use-cases" className="inline-flex items-center min-h-[44px] hover:text-white transition-colors">
              Who It&apos;s For
            </a>
            <a href="#faq" className="inline-flex items-center min-h-[44px] hover:text-white transition-colors">
              FAQ
            </a>
            <Link to="/room" className="inline-flex items-center min-h-[44px] text-brand-300 hover:text-brand-200 font-medium">
              Open a Room
            </Link>
          </div>
        </div>
      </footer>
    </>
  );
};

export default FaqAndCta;
