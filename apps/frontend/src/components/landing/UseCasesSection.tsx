import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  GraduationCap,
  Users,
  BookOpenCheck,
  Rocket,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

interface UseCase {
  id: string;
  tabLabel: string;
  headline: string;
  summary: string;
  icon: React.ComponentType<{ className?: string }>;
  accentBadge: string;
  accentDot: string;
  benefits: string[];
  mockRoomTitle: string;
  mockLanguage: string;
  mockMembers: { initial: string; name: string; role: string; color: string }[];
  mockQuote: string;
}

const USE_CASES: UseCase[] = [
  {
    id: "students",
    tabLabel: "Study Buddies & Students",
    headline: "Tackle homework and exam prep side by side",
    summary:
      "No more sending screenshots back and forth or trying to read tiny blurry screens on a video call. Open one room and solve problems together.",
    icon: GraduationCap,
    accentBadge: "bg-teal-500/15 text-teal-300 border-teal-400/25",
    accentDot: "bg-teal-400",
    benefits: [
      "Work through lab assignments together in real time",
      "Test practice inputs and compare answers immediately",
      "Switch between Python, Java, C++, and JavaScript for any class",
    ],
    mockRoomTitle: "CS 101 Midterm Prep",
    mockLanguage: "Python",
    mockMembers: [
      { initial: "M", name: "Maya", role: "Testing practice input", color: "bg-teal-400" },
      { initial: "D", name: "Devon", role: "Checking solution", color: "bg-sky-400" },
    ],
    mockQuote: "We finished our whole study guide in half the time.",
  },
  {
    id: "teams",
    tabLabel: "Remote Teams",
    headline: "Brainstorm and pair up without screen-share lag",
    summary:
      "When two minds look at the same challenge, progress happens twice as fast. Share a room link during any call and build ideas together live.",
    icon: Users,
    accentBadge: "bg-sky-500/15 text-sky-300 border-sky-400/25",
    accentDot: "bg-sky-400",
    benefits: [
      "Everyone can type and test ideas — not just the person sharing a screen",
      "Walk through solutions live during team check-ins or interviews",
      "Zero onboarding friction for teammates or guests",
    ],
    mockRoomTitle: "Sprint Brainstorm Room",
    mockLanguage: "JavaScript",
    mockMembers: [
      { initial: "L", name: "Liam", role: "Sketching logic", color: "bg-sky-400" },
      { initial: "S", name: "Sofia", role: "Running test cases", color: "bg-violet-400" },
    ],
    mockQuote: "Way smoother than dictating edits over a screen share.",
  },
  {
    id: "mentors",
    tabLabel: "Mentors & Tutors",
    headline: "Guide learners hands-on, line by line",
    summary:
      "Turn every lesson into an interactive workshop. Demonstrate a concept, then hand over the keyboard so your student can try it right away.",
    icon: BookOpenCheck,
    accentBadge: "bg-violet-500/15 text-violet-300 border-violet-400/25",
    accentDot: "bg-violet-400",
    benefits: [
      "Share a simple 6-digit code at the start of every session",
      "Watch your learner write and offer gentle guidance on the spot",
      "Run examples live so concepts click instantly",
    ],
    mockRoomTitle: "1-on-1 Coaching Session",
    mockLanguage: "C++",
    mockMembers: [
      { initial: "P", name: "Priya", role: "Mentor guiding live", color: "bg-violet-400" },
      { initial: "A", name: "Alex", role: "Trying example #2", color: "bg-amber-400" },
    ],
    mockQuote: "My students learn so much faster when we build side by side.",
  },
  {
    id: "creators",
    tabLabel: "Hackathons & Creators",
    headline: "Go from rough idea to working demo fast",
    summary:
      "When the clock is ticking, every minute counts. Spin up a shared space in seconds, test snippets across languages, and keep momentum high.",
    icon: Rocket,
    accentBadge: "bg-amber-500/15 text-amber-300 border-amber-400/25",
    accentDot: "bg-amber-400",
    benefits: [
      "Zero setup time — jump straight into prototyping with your team",
      "Pick from 6 languages including Go and Rust whenever inspiration strikes",
      "See live run outputs instantly across every teammate's screen",
    ],
    mockRoomTitle: "Weekend Build Jam",
    mockLanguage: "Go",
    mockMembers: [
      { initial: "R", name: "Riya", role: "Prototyping feature", color: "bg-amber-400" },
      { initial: "K", name: "Kai", role: "Verifying output", color: "bg-teal-400" },
    ],
    mockQuote: "We shared a room code and had a working prototype before lunch.",
  },
];

const UseCasesSection: React.FC = () => {
  const [activeId, setActiveId] = useState<string>(USE_CASES[0].id);
  const current = USE_CASES.find((u) => u.id === activeId) || USE_CASES[0];
  const ActiveIcon = current.icon;

  return (
    <section id="use-cases" className="relative py-20 sm:py-28 scroll-mt-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="max-w-2xl mx-auto text-center mb-10 sm:mb-14">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/[0.06] border border-white/10 text-brand-300 text-xs font-semibold uppercase tracking-wider mb-4">
            Who It&apos;s For
          </span>
          <h2 className="font-display font-bold tracking-tight text-white text-[clamp(1.75rem,3.6vw,2.85rem)] leading-tight">
            Made for anyone who loves building with others
          </h2>
          <p className="mt-4 text-slate-400 text-base sm:text-lg leading-relaxed">
            Whether you are studying for a class, mentoring a friend, or jamming with a
            remote team, CollabSpace adapts effortlessly to your moment.
          </p>
        </div>

        {/* Interactive Audience Tabs */}
        <div
          role="tablist"
          aria-label="CollabSpace use cases"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-8"
        >
          {USE_CASES.map((item) => {
            const Icon = item.icon;
            const isSelected = item.id === activeId;
            return (
              <button
                key={item.id}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => setActiveId(item.id)}
                className={`flex items-center gap-3 px-4 min-h-[54px] rounded-2xl text-left border transition-all duration-200 ${
                  isSelected
                    ? "bg-white/[0.09] border-brand-400/45 text-white shadow-[0_0_28px_-10px_rgba(1,201,179,0.45)]"
                    : "bg-white/[0.03] hover:bg-white/[0.06] border-white/[0.08] text-slate-300"
                }`}
              >
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                    isSelected
                      ? "bg-brand-500/20 text-brand-300"
                      : "bg-white/[0.05] text-slate-400"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </div>
                <span className="text-sm font-semibold leading-snug">
                  {item.tabLabel}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Use Case Detail Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28 }}
            className="glass-panel rounded-3xl p-6 sm:p-8 lg:p-10"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              {/* Left Description */}
              <div className="lg:col-span-7">
                <div
                  className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border text-xs font-semibold mb-4 ${current.accentBadge}`}
                >
                  <ActiveIcon className="w-3.5 h-3.5" />
                  <span>{current.tabLabel}</span>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-bold text-white leading-tight">
                  {current.headline}
                </h3>
                <p className="mt-3.5 text-slate-300/90 text-base leading-relaxed">
                  {current.summary}
                </p>

                <ul className="mt-6 space-y-3">
                  {current.benefits.map((benefit) => (
                    <li key={benefit} className="flex items-start gap-3 text-sm sm:text-base text-slate-200">
                      <CheckCircle2 className="w-5 h-5 text-brand-400 shrink-0 mt-0.5" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7">
                  <Link
                    to="/room"
                    className="group inline-flex items-center gap-2 px-5 min-h-[46px] rounded-xl bg-white/[0.08] hover:bg-white/[0.14] border border-white/10 text-sm font-semibold text-white transition-colors"
                  >
                    <span>Try a Live Room Now</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </div>

              {/* Right Visual Session Card */}
              <div className="lg:col-span-5">
                <div className="rounded-2xl bg-surface-950/85 border border-white/10 p-5 sm:p-6 space-y-5 shadow-2xl">
                  <div className="flex items-center justify-between gap-2 pb-4 border-b border-white/[0.08]">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${current.accentDot} animate-pulse`} />
                      <span className="font-display font-semibold text-sm sm:text-base text-white truncate">
                        {current.mockRoomTitle}
                      </span>
                    </div>
                    <span className="px-2.5 py-1 rounded-lg bg-white/[0.06] border border-white/[0.08] text-xs font-medium text-slate-300 shrink-0">
                      {current.mockLanguage}
                    </span>
                  </div>

                  <div className="space-y-3">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                      Active in this room
                    </p>
                    {current.mockMembers.map((member) => (
                      <div
                        key={member.name}
                        className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]"
                      >
                        <div
                          className={`w-9 h-9 rounded-full ${member.color} text-slate-950 font-bold text-sm flex items-center justify-center shrink-0`}
                        >
                          {member.initial}
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-white">{member.name}</p>
                          <p className="text-xs text-slate-400 truncate">{member.role}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <blockquote className="p-4 rounded-xl bg-gradient-to-br from-brand-500/10 to-blue-500/5 border border-brand-400/20 text-sm text-slate-200 italic leading-relaxed">
                    &ldquo;{current.mockQuote}&rdquo;
                  </blockquote>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default UseCasesSection;
