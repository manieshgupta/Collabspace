import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Play,
  Users,
  Sparkles,
  CheckCircle2,
  MessageSquareText,
  RotateCcw,
} from "lucide-react";

interface Scenario {
  id: string;
  label: string;
  language: string;
  roomCode: string;
  inputSample: string;
  lines: {
    num: number;
    content: string;
    highlight?: "teal" | "sky" | "violet";
    editor?: string;
    note?: string;
  }[];
  outputLines: string[];
  activityFeed: { person: string; color: string; action: string }[];
}

const SCENARIOS: Scenario[] = [
  {
    id: "study",
    label: "Study Session",
    language: "Python",
    roomCode: "319 408",
    inputSample: "92, 88, 95, 100",
    lines: [
      { num: 1, content: "# Practice problem: calculate our class average" },
      { num: 2, content: "scores = [92, 88, 95, 100]" },
      {
        num: 3,
        content: "average = sum(scores) / len(scores)",
        highlight: "teal",
        editor: "Maya",
        note: "Nice! That's super clean.",
      },
      { num: 4, content: 'print(f"Class average: {average:.1f}%")' },
      {
        num: 5,
        content: 'print("Ready for tomorrow\'s quiz!")',
        highlight: "sky",
        editor: "Liam",
      },
    ],
    outputLines: ["Class average: 93.8%", "Ready for tomorrow's quiz!"],
    activityFeed: [
      { person: "Maya", color: "bg-teal-400", action: "updated line 3" },
      { person: "Liam", color: "bg-sky-400", action: "added celebratory output" },
      { person: "Priya", color: "bg-violet-400", action: "checked the test scores" },
    ],
  },
  {
    id: "team",
    label: "Team Idea",
    language: "JavaScript",
    roomCode: "742 155",
    inputSample: "Alex, Jordan, Sam",
    lines: [
      { num: 1, content: "// Split lunch bill evenly for the group" },
      { num: 2, content: "const total = 84; const friends = 3;" },
      {
        num: 3,
        content: "const eachPays = (total / friends).toFixed(2);",
        highlight: "sky",
        editor: "Liam",
        note: "Let's include a 15% tip next!",
      },
      {
        num: 4,
        content: 'console.log(`Each friend pays: $${eachPays}`);',
        highlight: "violet",
        editor: "Priya",
      },
      { num: 5, content: 'console.log("All settled in seconds!");' },
    ],
    outputLines: ["Each friend pays: $28.00", "All settled in seconds!"],
    activityFeed: [
      { person: "Liam", color: "bg-sky-400", action: "wrote the bill helper" },
      { person: "Priya", color: "bg-violet-400", action: "formatted the total" },
      { person: "Maya", color: "bg-teal-400", action: "switched room to JavaScript" },
    ],
  },
  {
    id: "tutor",
    label: "Live Tutoring",
    language: "C++",
    roomCode: "605 829",
    inputSample: "5",
    lines: [
      { num: 1, content: "// Build a quick countdown together" },
      { num: 2, content: "#include <iostream>" },
      { num: 3, content: "int main() {" },
      {
        num: 4,
        content: '  for (int i = 3; i >= 1; i--) std::cout << i << "... ";',
        highlight: "violet",
        editor: "Priya",
        note: "Try changing 3 to 5 and press Run!",
      },
      {
        num: 5,
        content: '  std::cout << "Liftoff!" << std::endl;',
        highlight: "teal",
        editor: "Maya",
      },
      { num: 6, content: "}" },
    ],
    outputLines: ["3... 2... 1... Liftoff!"],
    activityFeed: [
      { person: "Priya", color: "bg-violet-400", action: "highlighted the loop step" },
      { person: "Maya", color: "bg-teal-400", action: "finished the final message" },
      { person: "Liam", color: "bg-sky-400", action: "watching live" },
    ],
  },
];

const HIGHLIGHT_STYLES = {
  teal: {
    row: "bg-teal-400/[0.09] border-teal-400/25",
    badge: "bg-teal-400 text-slate-950",
    caret: "bg-teal-400",
  },
  sky: {
    row: "bg-sky-400/[0.09] border-sky-400/25",
    badge: "bg-sky-400 text-slate-950",
    caret: "bg-sky-400",
  },
  violet: {
    row: "bg-violet-400/[0.09] border-violet-400/25",
    badge: "bg-violet-400 text-slate-950",
    caret: "bg-violet-400",
  },
};

const LiveCollabDemo: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>(SCENARIOS[0].id);
  const [isRunning, setIsRunning] = useState(false);
  const [showOutput, setShowOutput] = useState(true);
  const [activeFeedIdx, setActiveFeedIdx] = useState(0);

  const scenario = SCENARIOS.find((s) => s.id === selectedId) || SCENARIOS[0];

  useEffect(() => {
    setActiveFeedIdx(0);
    const timer = setInterval(() => {
      setActiveFeedIdx((prev) => (prev + 1) % 3);
    }, 2600);
    return () => clearInterval(timer);
  }, [selectedId]);

  const handleSimulateRun = () => {
    setIsRunning(true);
    setShowOutput(false);
    setTimeout(() => {
      setIsRunning(false);
      setShowOutput(true);
    }, 650);
  };

  return (
    <section id="live-demo" className="relative py-20 sm:py-28 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-2xl mx-auto text-center mb-10 sm:mb-14">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-brand-500/10 border border-brand-400/20 text-brand-300 text-xs font-semibold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            See It In Action
          </span>
          <h2 className="font-display font-bold tracking-tight text-white text-[clamp(1.75rem,3.6vw,2.85rem)] leading-tight">
            Watch teamwork happen right before your eyes
          </h2>
          <p className="mt-4 text-slate-400 text-base sm:text-lg leading-relaxed">
            Pick a scenario below and click Run. Everyone in the room sees every edit,
            language change, and live result at the exact same moment.
          </p>
        </div>

        {/* Scenario Switcher Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-8">
          {SCENARIOS.map((item) => {
            const active = item.id === selectedId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setSelectedId(item.id);
                  setShowOutput(true);
                }}
                className={`inline-flex items-center gap-2 px-4 sm:px-5 min-h-[44px] rounded-xl text-sm font-semibold transition-all duration-200 ${
                  active
                    ? "bg-gradient-to-r from-brand-400 to-sky-400 text-slate-950 shadow-lg shadow-brand-500/20"
                    : "bg-white/[0.05] hover:bg-white/[0.09] text-slate-300 border border-white/10"
                }`}
              >
                <span>{item.label}</span>
                <span
                  className={`text-xs px-2 py-0.5 rounded-md ${
                    active ? "bg-slate-950/15 text-slate-950" : "bg-white/[0.07] text-slate-400"
                  }`}
                >
                  {item.language}
                </span>
              </button>
            );
          })}
        </div>

        {/* Interactive Simulated Workspace Card */}
        <div className="glass-panel rounded-2xl sm:rounded-3xl overflow-hidden border border-white/10">
          {/* Top Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-4 border-b border-white/[0.08] bg-white/[0.02]">
            <div className="flex flex-wrap items-center gap-3 min-w-0">
              <div className="flex items-center gap-2 text-sm font-semibold text-white">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>Room #{scenario.roomCode}</span>
              </div>
              <span className="px-2.5 py-1 rounded-lg bg-white/[0.06] border border-white/[0.08] text-xs font-medium text-slate-300">
                {scenario.language}
              </span>
            </div>

            <div className="flex items-center gap-3">
              {/* Live People Count */}
              <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.07] text-xs text-slate-300">
                <Users className="w-3.5 h-3.5 text-brand-400" />
                <span>3 people live</span>
              </div>

              {/* Interactive Run Button */}
              <button
                type="button"
                onClick={handleSimulateRun}
                disabled={isRunning}
                className="inline-flex items-center gap-2 px-4 min-h-[44px] rounded-xl bg-gradient-to-r from-brand-400 to-sky-400 hover:brightness-110 text-slate-950 text-sm font-semibold shadow-md shadow-brand-500/20 transition-all active:scale-[0.98] disabled:opacity-70"
              >
                {isRunning ? (
                  <>
                    <RotateCcw className="w-4 h-4 animate-spin" />
                    <span>Running...</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 fill-current" />
                    <span>Run Together</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Main Split Preview: Left Editor / Right Shared Sidebar */}
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Shared Code Canvas */}
            <div className="lg:col-span-8 p-4 sm:p-6 border-b lg:border-b-0 lg:border-r border-white/[0.08] min-w-0">
              <AnimatePresence mode="wait">
                <motion.div
                  key={scenario.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-2.5 font-mono text-xs sm:text-sm"
                >
                  {scenario.lines.map((line) => {
                    const style = line.highlight ? HIGHLIGHT_STYLES[line.highlight] : null;
                    return (
                      <div key={line.num} className="space-y-1.5">
                        <div
                          className={`flex items-start gap-3 px-2.5 py-1.5 rounded-lg border transition-colors ${
                            style
                              ? style.row
                              : "border-transparent hover:bg-white/[0.02]"
                          }`}
                        >
                          <span className="w-5 text-right text-slate-500 select-none shrink-0">
                            {line.num}
                          </span>
                          <div className="flex flex-wrap items-center gap-1.5 min-w-0 flex-1">
                            <span className="text-slate-200 break-words leading-relaxed">
                              {line.content}
                            </span>
                            {line.editor && style && (
                              <span className="inline-flex items-center shrink-0">
                                <span className={`w-0.5 h-4 ${style.caret} animate-pulse`} />
                                <span
                                  className={`ml-1 px-1.5 py-0.5 rounded font-sans text-[10px] font-bold leading-none ${style.badge}`}
                                >
                                  {line.editor}
                                </span>
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Inline Friendly Comment Bubble */}
                        {line.note && (
                          <div className="ml-8 sm:ml-10 inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/[0.05] border border-white/[0.09] font-sans text-xs text-slate-300 max-w-full">
                            <MessageSquareText className="w-3.5 h-3.5 text-brand-300 shrink-0" />
                            <span className="break-words">{line.note}</span>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Right Sidebar: Live Participants + Shared Input & Output */}
            <div className="lg:col-span-4 p-4 sm:p-6 bg-surface-950/50 flex flex-col justify-between gap-5 min-w-0">
              {/* Live Activity Ticker */}
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
                  Happening Live
                </p>
                <div className="space-y-2">
                  {scenario.activityFeed.map((item, idx) => {
                    const isCurrent = idx === activeFeedIdx;
                    return (
                      <div
                        key={item.person}
                        className={`flex items-center gap-2.5 px-3 py-2 rounded-xl border text-xs transition-all duration-300 ${
                          isCurrent
                            ? "bg-white/[0.07] border-white/15 text-white"
                            : "bg-white/[0.02] border-transparent text-slate-400"
                        }`}
                      >
                        <span
                          className={`w-2.5 h-2.5 rounded-full shrink-0 ${item.color}`}
                        />
                        <span className="font-semibold text-slate-100 shrink-0">
                          {item.person}
                        </span>
                        <span className="truncate">{item.action}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Shared Test Input */}
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                  Shared Input
                </p>
                <div className="px-3.5 py-2.5 rounded-xl bg-surface-900 border border-white/[0.08] font-mono text-xs text-slate-300 break-words">
                  {scenario.inputSample}
                </div>
              </div>

              {/* Live Shared Output */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Shared Output
                  </p>
                  <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-400">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Visible to everyone
                  </span>
                </div>
                <div className="min-h-[84px] px-3.5 py-3 rounded-xl bg-surface-900 border border-emerald-500/20 font-mono text-xs text-emerald-300">
                  {isRunning ? (
                    <span className="text-slate-400 animate-pulse">
                      Running project for everyone in the room...
                    </span>
                  ) : showOutput ? (
                    <motion.div
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="space-y-1"
                    >
                      {scenario.outputLines.map((out, i) => (
                        <p key={i} className="break-words">
                          &gt; {out}
                        </p>
                      ))}
                    </motion.div>
                  ) : null}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LiveCollabDemo;
