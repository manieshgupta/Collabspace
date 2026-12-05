import React, { useState, useEffect, useRef } from "react";
import MonacoEditor, { type OnMount } from "@monaco-editor/react";
import { useRecoilState } from "recoil";
import { useNavigate, useParams, Link } from "react-router-dom";
import {
  Play,
  Sun,
  Moon,
  Copy,
  Check,
  Users,
  Terminal,
  FileInput,
  Trash2,
  Loader2,
  ChevronDown,
  Hash,
  Share2,
} from "lucide-react";
import { userAtom } from "../atoms/userAtom";
import { socketAtom } from "../atoms/socketAtom";
import { connectedUsersAtom } from "../atoms/connectedUsersAtom";
import { EXPRESS_SERVER_URL } from "../Globle";
import logoSvg from "../assets/collabspace.svg";

interface ConnectedUser {
  id: string;
  name: string;
  cursorPosition?: unknown;
}

type EditorTheme = "dark" | "light";
type MobileTab = "output" | "input" | "room";

const EDITOR_THEME_STORAGE_KEY = "collabspace-editor-theme";

const LANGUAGES = [
  { value: "javascript", label: "JavaScript", shortLabel: "JS", file: "main.js" },
  { value: "python", label: "Python", shortLabel: "Python", file: "main.py" },
  { value: "cpp", label: "C++", shortLabel: "C++", file: "main.cpp" },
  { value: "java", label: "Java", shortLabel: "Java", file: "Main.java" },
  { value: "rust", label: "Rust", shortLabel: "Rust", file: "main.rs" },
  { value: "go", label: "Go", shortLabel: "Go", file: "main.go" },
] as const;

const AVATAR_COLORS = [
  "bg-teal-400 text-slate-950",
  "bg-sky-400 text-slate-950",
  "bg-violet-400 text-slate-950",
  "bg-amber-400 text-slate-950",
  "bg-emerald-400 text-slate-950",
  "bg-rose-400 text-slate-950",
];

function copyTextSafely(text: string): Promise<boolean> {
  if (!text) return Promise.resolve(false);
  if (navigator.clipboard && window.isSecureContext) {
    return navigator.clipboard
      .writeText(text)
      .then(() => true)
      .catch(() => fallbackCopy(text));
  }
  return Promise.resolve(fallbackCopy(text));
}

function fallbackCopy(text: string): boolean {
  try {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

const CodeEditor: React.FC = () => {
  const [code, setCode] = useState<string>("// Write your code here...");
  const [language, setLanguage] = useState<string>("javascript");
  const [output, setOutput] = useState<string[]>([]);
  const [socket, setSocket] = useRecoilState<WebSocket | null>(socketAtom);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [currentButtonState, setCurrentButtonState] = useState<string>("Submit Code");
  const [input, setInput] = useState<string>("");
  const [user, setUser] = useRecoilState(userAtom);
  const [connectedUsers, setConnectedUsers] =
    useRecoilState<ConnectedUser[]>(connectedUsersAtom);

  const navigate = useNavigate();
  const parms = useParams();

  // Editor-only Dark/Light theme state (persisted independently, defaults to dark)
  const [editorTheme, setEditorTheme] = useState<EditorTheme>(() => {
    try {
      const saved = localStorage.getItem(EDITOR_THEME_STORAGE_KEY);
      return saved === "light" ? "light" : "dark";
    } catch {
      return "dark";
    }
  });

  // Responsive & UI micro-states
  const [isMobileViewport, setIsMobileViewport] = useState<boolean>(() =>
    typeof window !== "undefined" ? window.innerWidth < 768 : false
  );
  const [mobileTab, setMobileTab] = useState<MobileTab>("output");
  const [copiedCode, setCopiedCode] = useState<boolean>(false);
  const [copiedLink, setCopiedLink] = useState<boolean>(false);

  // Editor and remote change synchronization refs
  const editorRef = useRef<Parameters<OnMount>[0] | null>(null);
  const isRemoteChange = useRef<boolean>(false);
  const lastReceivedCode = useRef<string>("// Write your code here...");

  // State refs to keep WebSocket handlers stable without re-binding on each keystroke
  const codeRef = useRef(code);
  const inputRef = useRef(input);
  const languageRef = useRef(language);
  const currentButtonStateRef = useRef(currentButtonState);
  const isLoadingRef = useRef(isLoading);

  useEffect(() => {
    try {
      localStorage.setItem(EDITOR_THEME_STORAGE_KEY, editorTheme);
    } catch {
      // Ignore storage quota / privacy mode errors
    }
  }, [editorTheme]);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 767px)");
    const handleChange = (e: MediaQueryListEvent) => setIsMobileViewport(e.matches);
    setIsMobileViewport(mediaQuery.matches);
    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  useEffect(() => {
    codeRef.current = code;
  }, [code]);

  useEffect(() => {
    inputRef.current = input;
  }, [input]);

  useEffect(() => {
    languageRef.current = language;
  }, [language]);

  useEffect(() => {
    currentButtonStateRef.current = currentButtonState;
  }, [currentButtonState]);

  useEffect(() => {
    isLoadingRef.current = isLoading;
  }, [isLoading]);

  // WebSocket connection initialization & cleanup
  useEffect(() => {
    if (!socket) {
      navigate("/" + parms.roomId);
    } else {
      if (socket.readyState === WebSocket.OPEN) {
        socket.send(
          JSON.stringify({
            type: "requestToGetUsers",
            userId: user.id,
          })
        );

        socket.send(
          JSON.stringify({
            type: "requestForAllData",
          })
        );
      }

      socket.onclose = () => {
        console.log("Connection closed");
        setUser({
          id: "",
          name: "",
          roomId: "",
        });
        setSocket(null);
      };
    }
    return () => {
      socket?.close();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // WebSocket message handling
  useEffect(() => {
    if (!socket) {
      navigate("/" + parms.roomId);
    } else {
      socket.onmessage = (event) => {
        const data = JSON.parse(event.data);

        if (data.type === "users") {
          setConnectedUsers(data.users);
        }

        if (data.type === "code") {
          if (editorRef.current && editorRef.current.getValue() === data.code) {
            return;
          }
          lastReceivedCode.current = data.code;
          isRemoteChange.current = true;
          setCode(data.code);
          if (editorRef.current) {
            const position = editorRef.current.getPosition();
            editorRef.current.setValue(data.code);
            if (position) {
              editorRef.current.setPosition(position);
            }
          }
          setTimeout(() => {
            isRemoteChange.current = false;
          }, 0);
        }

        if (data.type === "input") {
          setInput(data.input);
        }

        if (data.type === "language") {
          setLanguage(data.language);
        }

        if (data.type === "submitBtnStatus") {
          setCurrentButtonState(data.value);
          setIsLoading(data.isLoading);
        }

        if (data.type === "output") {
          setOutput((prevOutput) => [...prevOutput, data.message]);
          setMobileTab("output");
          handleButtonStatus("Submit Code", false);
        }

        if (data.type === "cursorPosition") {
          setConnectedUsers((prevUsers) =>
            prevUsers.map((u) => {
              if (u.id === data.userId) {
                return { ...u, cursorPosition: data.cursorPosition };
              }
              return u;
            })
          );
        }

        if (data.type === "requestForAllData") {
          if (socket && socket.readyState === WebSocket.OPEN) {
            socket.send(
              JSON.stringify({
                type: "allData",
                code: editorRef.current ? editorRef.current.getValue() : codeRef.current,
                input: inputRef.current,
                language: languageRef.current,
                currentButtonState: currentButtonStateRef.current,
                isLoading: isLoadingRef.current,
                userId: data.userId,
              })
            );
          }
        }

        if (data.type === "allData") {
          lastReceivedCode.current = data.code;
          isRemoteChange.current = true;
          setCode(data.code);
          setInput(data.input);
          setLanguage(data.language);
          setCurrentButtonState(data.currentButtonState);
          setIsLoading(data.isLoading);
          if (editorRef.current && editorRef.current.getValue() !== data.code) {
            editorRef.current.setValue(data.code);
          }
          setTimeout(() => {
            isRemoteChange.current = false;
          }, 0);
        }
      };
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [socket]);

  const handleButtonStatus = (value: string, loading: boolean) => {
    setCurrentButtonState(value);
    setIsLoading(loading);
    if (socket && socket.readyState === WebSocket.OPEN) {
      socket.send(
        JSON.stringify({
          type: "submitBtnStatus",
          value,
          isLoading: loading,
          roomId: user.roomId,
        })
      );
    }
  };

  const handleSubmit = async () => {
    setMobileTab("output");
    handleButtonStatus("Submitting...", true);
    const submission = {
      code,
      language,
      roomId: user.roomId,
      input,
    };

    if (socket && socket.readyState === WebSocket.OPEN) {
      socket.send(user?.id ? user.id : "");
    }

    try {
      const res = await fetch(`${EXPRESS_SERVER_URL}/submit`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(submission),
      });

      if (!res.ok) {
        setOutput((prevOutput) => [
          ...prevOutput,
          "Error submitting code. Please try again.",
        ]);
        handleButtonStatus("Submit Code", false);
        return;
      }

      handleButtonStatus("Compiling...", true);
    } catch {
      setOutput((prevOutput) => [
        ...prevOutput,
        "Error submitting code. Please try again.",
      ]);
      handleButtonStatus("Submit Code", false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const val = e.target.value;
    setInput(val);
    if (socket && socket.readyState === WebSocket.OPEN) {
      socket.send(
        JSON.stringify({
          type: "input",
          input: val,
          roomId: user.roomId,
        })
      );
    }
  };

  const handleLanguageChange = (value: string) => {
    setLanguage(value);
    if (socket && socket.readyState === WebSocket.OPEN) {
      socket.send(
        JSON.stringify({
          type: "language",
          language: value,
          roomId: user.roomId,
        })
      );
    }
  };

  const handleEditorDidMount: OnMount = (editor) => {
    editorRef.current = editor;

    editor.onDidChangeModelContent(() => {
      if (isRemoteChange.current) {
        return;
      }
      const currentVal = editor.getValue();
      if (currentVal === lastReceivedCode.current) {
        return;
      }

      setCode(currentVal);
      if (socket && socket.readyState === WebSocket.OPEN) {
        socket.send(
          JSON.stringify({
            type: "code",
            code: currentVal,
            roomId: user.roomId,
          })
        );
      }
    });
  };

  const roomCode = user.roomId || parms.roomId || "";
  const activeLangMeta =
    LANGUAGES.find((item) => item.value === language) || LANGUAGES[0];
  const isDark = editorTheme === "dark";

  const handleCopyRoomCode = async () => {
    const ok = await copyTextSafely(roomCode);
    if (ok) {
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 1800);
    }
  };

  const handleCopyInviteLink = async () => {
    const shareUrl = `${window.location.origin}/${roomCode}`;
    const ok = await copyTextSafely(shareUrl);
    if (ok) {
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 1800);
    }
  };

  const toggleTheme = () => {
    setEditorTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  // Theme-scoped surface tokens matching the landing page in Dark Mode & crisp Light Mode
  const t = {
    pageBg: isDark
      ? "bg-[#070B14] text-slate-100"
      : "bg-slate-50 text-slate-900",
    headerBg: isDark
      ? "bg-[#0B1120]/90 border-white/[0.08] shadow-[0_8px_30px_-12px_rgba(0,0,0,0.75)]"
      : "bg-white/95 border-slate-200/90 shadow-sm",
    panelBg: isDark
      ? "bg-[#0B1120]/90 border-white/[0.08] shadow-[0_18px_48px_-16px_rgba(0,0,0,0.65)]"
      : "bg-white border-slate-200/90 shadow-[0_2px_10px_-3px_rgba(15,23,42,0.08)]",
    subHeaderBg: isDark
      ? "bg-white/[0.025] border-white/[0.07]"
      : "bg-slate-50/80 border-slate-200/80",
    controlBg: isDark
      ? "bg-white/[0.05] hover:bg-white/[0.09] border-white/[0.1] text-slate-100"
      : "bg-slate-100 hover:bg-slate-200/75 border-slate-200 text-slate-800",
    inputBg: isDark
      ? "bg-[#070B14]/85 border-white/[0.08] text-slate-100 placeholder:text-slate-500 focus:border-brand-400/50 focus:ring-brand-400/30"
      : "bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-brand-500/60 focus:ring-brand-500/20",
    consoleBg: isDark
      ? "bg-[#070B14]/85 border-white/[0.08]"
      : "bg-slate-50/95 border-slate-200/90",
    mutedText: isDark ? "text-slate-400" : "text-slate-500",
    subtleBadge: isDark
      ? "bg-white/[0.06] text-slate-300 border-white/[0.08]"
      : "bg-slate-100 text-slate-600 border-slate-200",
    submitBtn: isDark
      ? "bg-gradient-to-r from-brand-400 via-brand-500 to-sky-400 hover:brightness-110 text-slate-950 shadow-[0_0_24px_-6px_rgba(1,201,179,0.55)]"
      : "bg-gradient-to-r from-brand-500 via-brand-600 to-sky-600 hover:brightness-105 text-white shadow-md shadow-brand-500/25",
    userPill: isDark
      ? "bg-white/[0.04] border-white/[0.08] text-slate-100"
      : "bg-slate-50 border-slate-200/90 text-slate-800",
    outputLine: isDark ? "text-emerald-300" : "text-emerald-700",
    errorLine: isDark ? "text-rose-300" : "text-rose-600",
    scrollClass: isDark ? "" : "editor-light-scroll",
  };

  return (
    <div
      className={`relative h-[100dvh] w-full max-w-full overflow-hidden flex flex-col font-sans transition-colors duration-200 ${t.pageBg}`}
    >
      {/* Light-mode scoped scrollbar styling (keeps global landing page CSS untouched) */}
      {!isDark && (
        <style>{`
          .editor-light-scroll::-webkit-scrollbar { width: 8px; height: 8px; }
          .editor-light-scroll::-webkit-scrollbar-track { background: #f1f5f9; }
          .editor-light-scroll::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 9999px; }
          .editor-light-scroll::-webkit-scrollbar-thumb:hover { background: #94a3b8; }
        `}</style>
      )}

      {/* Subtle Dark Mode Ambient Top Glow (echoes landing page) */}
      {isDark && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-x-0 -top-24 h-48 flex justify-center overflow-hidden z-0"
        >
          <div className="w-[620px] max-w-[90vw] h-36 rounded-full bg-brand-500/15 blur-[90px]" />
        </div>
      )}

      {/* ================= TOP HEADER BAR ================= */}
      <header
        className={`relative z-20 shrink-0 h-14 lg:h-16 px-2.5 sm:px-4 lg:px-5 border-b backdrop-blur-xl flex items-center justify-between gap-2 transition-colors duration-200 ${t.headerBg}`}
      >
        {/* Left: Brand Logo (+ compact mobile room code pill) */}
        <div className="flex items-center gap-2 sm:gap-3 min-w-0 shrink-0">
          <Link
            to="/"
            title="Back to CollabSpace Home"
            className="flex items-center gap-2 shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 rounded-xl"
          >
            <div
              className={`flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-xl border ${
                isDark
                  ? "bg-gradient-to-br from-brand-500/20 to-blue-500/20 border-white/10"
                  : "bg-gradient-to-br from-brand-500/15 to-sky-500/15 border-slate-200"
              }`}
            >
              <img
                src={logoSvg}
                alt="CollabSpace"
                className="w-5 h-5 sm:w-6 sm:h-6 object-contain"
              />
            </div>
            <span className="hidden sm:inline font-display font-bold text-base lg:text-lg tracking-tight">
              CollabSpace
            </span>
          </Link>

          {/* Compact Copy Room Code Pill on Mobile (< 1024px) */}
          {roomCode && (
            <button
              type="button"
              onClick={handleCopyRoomCode}
              title="Copy room invitation code"
              className={`lg:hidden inline-flex items-center gap-1.5 px-2.5 h-9 rounded-xl border text-xs font-mono font-semibold whitespace-nowrap transition-colors ${t.controlBg}`}
            >
              <Hash className="w-3.5 h-3.5 text-brand-400 shrink-0" />
              <span>{roomCode}</span>
              {copiedCode ? (
                <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              ) : (
                <Copy className="w-3 h-3 opacity-70 shrink-0" />
              )}
            </button>
          )}
        </div>

        {/* Right: Desktop Room Badge, Language Selector, Theme Toggle, Submit Button */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          {/* Desktop Invitation Code Badge with One-Click Copy */}
          {roomCode && (
            <div
              className={`hidden lg:flex items-center gap-2 pl-3 pr-1.5 h-10 rounded-xl border transition-colors ${
                isDark
                  ? "bg-white/[0.04] border-white/[0.09]"
                  : "bg-slate-100/90 border-slate-200"
              }`}
            >
              <span className={`text-xs font-medium ${t.mutedText}`}>Room</span>
              <span className="font-mono text-sm font-semibold tracking-wider">
                {roomCode}
              </span>
              <button
                type="button"
                onClick={handleCopyRoomCode}
                aria-label="Copy invitation code"
                className={`inline-flex items-center gap-1.5 px-2.5 h-7 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                  copiedCode
                    ? isDark
                      ? "bg-emerald-500/20 text-emerald-300"
                      : "bg-emerald-100 text-emerald-700"
                    : isDark
                    ? "bg-white/[0.08] hover:bg-white/[0.14] text-slate-200"
                    : "bg-white hover:bg-slate-200/70 text-slate-700 border border-slate-200/80"
                }`}
              >
                {copiedCode ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          )}

          {/* Language Selector Dropdown */}
          <div className="relative shrink-0">
            <select
              aria-label="Select programming language"
              value={language}
              onChange={(e) => handleLanguageChange(e.target.value)}
              className={`appearance-none h-9 lg:h-10 pl-2.5 sm:pl-3.5 pr-7 sm:pr-8 rounded-xl border text-xs sm:text-sm font-medium cursor-pointer focus:outline-none focus:ring-2 focus:ring-brand-400/50 transition-colors ${t.controlBg}`}
            >
              {LANGUAGES.map((lang) => (
                <option
                  key={lang.value}
                  value={lang.value}
                  className={
                    isDark
                      ? "bg-[#0B1120] text-slate-100"
                      : "bg-white text-slate-900"
                  }
                >
                  {lang.label}
                </option>
              ))}
            </select>
            <ChevronDown
              className={`pointer-events-none w-3.5 h-3.5 sm:w-4 sm:h-4 absolute right-2 sm:right-2.5 top-1/2 -translate-y-1/2 ${t.mutedText}`}
            />
          </div>

          {/* Editor-Only Dark / Light Mode Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
            className={`inline-flex items-center justify-center w-9 h-9 lg:w-10 lg:h-10 rounded-xl border transition-colors shrink-0 ${t.controlBg}`}
          >
            {isDark ? (
              <Sun className="w-4 h-4 text-amber-300" />
            ) : (
              <Moon className="w-4 h-4 text-slate-700" />
            )}
          </button>

          {/* Primary Submit / Run Code Button */}
          <button
            type="button"
            onClick={handleSubmit}
            disabled={isLoading}
            className={`inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-4 lg:px-5 h-9 lg:h-10 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all duration-200 active:scale-[0.98] disabled:opacity-65 disabled:cursor-not-allowed shrink-0 ${t.submitBtn}`}
          >
            {isLoading ? (
              <Loader2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 animate-spin shrink-0" />
            ) : (
              <Play className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-current shrink-0" />
            )}
            <span className="lg:hidden">
              {isLoading ? "Running..." : "Run"}
            </span>
            <span className="hidden lg:inline">{currentButtonState}</span>
          </button>
        </div>
      </header>

      {/* ================= MAIN SPLIT WORKSPACE ================= */}
      <main className="relative z-10 flex-1 min-h-0 flex flex-col lg:flex-row gap-2.5 lg:gap-3 p-2.5 sm:p-3 overflow-hidden">
        {/* LEFT / UPPER: Single Persistent Monaco Code Editor Pane (~72% on desktop) */}
        <section
          aria-label="Collaborative Code Editor"
          className={`flex-1 min-h-0 min-w-0 rounded-2xl border overflow-hidden flex flex-col transition-colors duration-200 ${t.panelBg}`}
        >
          {/* Sleek Editor Sub-bar */}
          <div
            className={`shrink-0 h-10 px-3 sm:px-4 border-b flex items-center justify-between gap-2 text-xs ${t.subHeaderBg}`}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="hidden sm:flex items-center gap-1.5 shrink-0">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-400/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
              </div>
              <span className="font-mono font-medium truncate">
                {activeLangMeta.file}
              </span>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-emerald-500">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>Synced Live</span>
              </span>
              <span
                className={`hidden sm:inline-flex px-2 py-0.5 rounded-md border text-[11px] font-medium ${t.subtleBadge}`}
              >
                {activeLangMeta.label}
              </span>
            </div>
          </div>

          {/* Monaco Editor Container */}
          <div className="flex-1 min-h-0 w-full">
            <MonacoEditor
              height="100%"
              value={code}
              language={language}
              theme={isDark ? "vs-dark" : "light"}
              onMount={handleEditorDidMount}
              options={{
                minimap: { enabled: !isMobileViewport },
                fontSize: isMobileViewport ? 13 : 14,
                fontFamily:
                  "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace",
                lineNumbersMinChars: isMobileViewport ? 3 : 4,
                glyphMargin: false,
                folding: !isMobileViewport,
                wordWrap: isMobileViewport ? "on" : "off",
                padding: { top: 12, bottom: 12 },
                scrollBeyondLastLine: false,
                smoothScrolling: true,
                automaticLayout: true,
                renderLineHighlight: "line",
                tabSize: 2,
              }}
            />
          </div>
        </section>

        {/* RIGHT SIDEBAR (DESKTOP >= 1024px) */}
        <aside
          aria-label="Workspace Panels"
          className="hidden lg:flex w-[320px] xl:w-[360px] shrink-0 flex-col gap-3 min-h-0"
        >
          {/* Active Users Card */}
          <div
            className={`shrink-0 rounded-2xl border overflow-hidden flex flex-col transition-colors duration-200 ${t.panelBg}`}
          >
            <div
              className={`px-4 py-2.5 border-b flex items-center justify-between gap-2 ${t.subHeaderBg}`}
            >
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-brand-400 shrink-0" />
                <h2 className="font-display text-sm font-semibold">
                  Active Users
                </h2>
              </div>
              <span
                className={`px-2 py-0.5 rounded-full text-xs font-semibold border ${t.subtleBadge}`}
              >
                {connectedUsers.length}
              </span>
            </div>

            <div
              className={`p-3 max-h-[124px] overflow-y-auto ${t.scrollClass}`}
            >
              {connectedUsers.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {connectedUsers.map((member, index) => (
                    <div
                      key={member.id || index}
                      className={`inline-flex items-center gap-2 pl-1.5 pr-3 py-1 rounded-full border text-xs font-medium max-w-full ${t.userPill}`}
                    >
                      <span
                        className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-bold shrink-0 ${
                          AVATAR_COLORS[index % AVATAR_COLORS.length]
                        }`}
                      >
                        {(member.name || "?").charAt(0).toUpperCase()}
                      </span>
                      <span className="truncate">{member.name}</span>
                      {member.id === user.id && (
                        <span className={`text-[10px] ${t.mutedText}`}>
                          (you)
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <p className={`text-xs ${t.mutedText}`}>
                  No users connected yet.
                </p>
              )}
            </div>
          </div>

          {/* Input (stdin) Card */}
          <div
            className={`shrink-0 rounded-2xl border overflow-hidden flex flex-col transition-colors duration-200 ${t.panelBg}`}
          >
            <div
              className={`px-4 py-2.5 border-b flex items-center justify-between gap-2 ${t.subHeaderBg}`}
            >
              <div className="flex items-center gap-2">
                <FileInput className="w-4 h-4 text-sky-400 shrink-0" />
                <h2 className="font-display text-sm font-semibold">Input</h2>
              </div>
              <span
                className={`font-mono text-[11px] px-2 py-0.5 rounded-md border ${t.subtleBadge}`}
              >
                stdin
              </span>
            </div>

            <div className="p-3">
              <textarea
                value={input}
                onChange={handleInputChange}
                placeholder={`Enter input for your code...\n5\n10`}
                className={`w-full h-28 p-3 rounded-xl border font-mono text-xs leading-relaxed resize-none focus:outline-none focus:ring-2 transition-colors ${t.inputBg} ${t.scrollClass}`}
              />
            </div>
          </div>

          {/* Output (stdout) Card */}
          <div
            className={`flex-1 min-h-0 rounded-2xl border overflow-hidden flex flex-col transition-colors duration-200 ${t.panelBg}`}
          >
            <div
              className={`shrink-0 px-4 py-2.5 border-b flex items-center justify-between gap-2 ${t.subHeaderBg}`}
            >
              <div className="flex items-center gap-2">
                <Terminal className="w-4 h-4 text-emerald-400 shrink-0" />
                <h2 className="font-display text-sm font-semibold">Output</h2>
                <span
                  className={`font-mono text-[11px] px-2 py-0.5 rounded-md border ${t.subtleBadge}`}
                >
                  stdout
                </span>
              </div>
              <button
                type="button"
                onClick={() => setOutput([])}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium transition-colors ${
                  isDark
                    ? "text-slate-400 hover:text-rose-300 hover:bg-rose-500/10"
                    : "text-slate-500 hover:text-rose-600 hover:bg-rose-50"
                }`}
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Clear</span>
              </button>
            </div>

            <div
              className={`flex-1 min-h-0 m-3 p-3.5 rounded-xl border overflow-y-auto font-mono text-xs leading-relaxed space-y-2 ${t.consoleBg} ${t.scrollClass}`}
            >
              {isLoading && (
                <div className="flex items-center gap-2 text-brand-400">
                  <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" />
                  <span>{currentButtonState}</span>
                </div>
              )}
              {output.length > 0 ? (
                output.map((line, index) => (
                  <pre
                    key={index}
                    className={`whitespace-pre-wrap break-words ${
                      line.startsWith("Error") ? t.errorLine : t.outputLine
                    }`}
                  >
                    {line}
                  </pre>
                ))
              ) : !isLoading ? (
                <p className={`font-sans text-xs ${t.mutedText}`}>
                  No output yet. Click{" "}
                  <span className="font-semibold">Submit Code</span> to run your
                  program and share results with the room.
                </p>
              ) : null}
            </div>
          </div>
        </aside>

        {/* BOTTOM TABBED PANEL (MOBILE & TABLET < 1024px) */}
        <section
          aria-label="Output, Input, and Room Panel"
          className={`lg:hidden h-[38%] min-h-[210px] max-h-[320px] shrink-0 rounded-2xl border overflow-hidden flex flex-col transition-colors duration-200 ${t.panelBg}`}
        >
          {/* Tab Bar */}
          <div
            role="tablist"
            className={`shrink-0 px-2 py-1.5 border-b flex items-center justify-between gap-1 ${t.subHeaderBg}`}
          >
            <div className="flex items-center gap-1 min-w-0">
              <button
                type="button"
                role="tab"
                aria-selected={mobileTab === "output"}
                onClick={() => setMobileTab("output")}
                className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 h-9 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors ${
                  mobileTab === "output"
                    ? isDark
                      ? "bg-brand-500/20 text-brand-200 border border-brand-400/30"
                      : "bg-brand-50 text-brand-700 border border-brand-200"
                    : `${t.mutedText} border border-transparent`
                }`}
              >
                <Terminal className="w-3.5 h-3.5 shrink-0" />
                <span>Output</span>
                {output.length > 0 && (
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
                )}
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={mobileTab === "input"}
                onClick={() => setMobileTab("input")}
                className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 h-9 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors ${
                  mobileTab === "input"
                    ? isDark
                      ? "bg-sky-500/20 text-sky-200 border border-sky-400/30"
                      : "bg-sky-50 text-sky-700 border border-sky-200"
                    : `${t.mutedText} border border-transparent`
                }`}
              >
                <FileInput className="w-3.5 h-3.5 shrink-0" />
                <span>Input</span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={mobileTab === "room"}
                onClick={() => setMobileTab("room")}
                className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 h-9 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors ${
                  mobileTab === "room"
                    ? isDark
                      ? "bg-violet-500/20 text-violet-200 border border-violet-400/30"
                      : "bg-violet-50 text-violet-700 border border-violet-200"
                    : `${t.mutedText} border border-transparent`
                }`}
              >
                <Users className="w-3.5 h-3.5 shrink-0" />
                <span>Users &amp; Room</span>
                <span
                  className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold leading-none ${
                    isDark
                      ? "bg-white/10 text-slate-200"
                      : "bg-slate-200 text-slate-700"
                  }`}
                >
                  {connectedUsers.length}
                </span>
              </button>
            </div>

            {mobileTab === "output" && output.length > 0 && (
              <button
                type="button"
                onClick={() => setOutput([])}
                className={`inline-flex items-center gap-1 px-2 h-8 rounded-lg text-xs font-medium shrink-0 transition-colors ${
                  isDark
                    ? "text-slate-400 hover:text-rose-300"
                    : "text-slate-500 hover:text-rose-600"
                }`}
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Clear</span>
              </button>
            )}
          </div>

          {/* Tab Content Area */}
          <div
            className={`flex-1 min-h-0 p-2.5 sm:p-3 overflow-y-auto ${t.scrollClass}`}
          >
            {mobileTab === "output" && (
              <div
                className={`h-full p-3 rounded-xl border overflow-y-auto font-mono text-xs leading-relaxed space-y-2 ${t.consoleBg} ${t.scrollClass}`}
              >
                {isLoading && (
                  <div className="flex items-center gap-2 text-brand-400">
                    <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" />
                    <span>{currentButtonState}</span>
                  </div>
                )}
                {output.length > 0 ? (
                  output.map((line, index) => (
                    <pre
                      key={index}
                      className={`whitespace-pre-wrap break-words ${
                        line.startsWith("Error") ? t.errorLine : t.outputLine
                      }`}
                    >
                      {line}
                    </pre>
                  ))
                ) : !isLoading ? (
                  <p className={`font-sans text-xs ${t.mutedText}`}>
                    No output yet. Tap <span className="font-semibold">Run</span>{" "}
                    above to execute your code and see live results here.
                  </p>
                ) : null}
              </div>
            )}

            {mobileTab === "input" && (
              <textarea
                value={input}
                onChange={handleInputChange}
                placeholder={`Enter input (stdin) for your code...\n5\n10`}
                className={`w-full h-full p-3 rounded-xl border font-mono text-xs leading-relaxed resize-none focus:outline-none focus:ring-2 transition-colors ${t.inputBg} ${t.scrollClass}`}
              />
            )}

            {mobileTab === "room" && (
              <div className="space-y-3">
                {/* Room Code & Share Row */}
                <div
                  className={`p-3 rounded-xl border flex flex-wrap items-center justify-between gap-2 ${t.consoleBg}`}
                >
                  <div>
                    <p
                      className={`text-[11px] uppercase tracking-wider font-medium ${t.mutedText}`}
                    >
                      Invitation Code
                    </p>
                    <p className="font-mono text-base font-bold tracking-widest mt-0.5">
                      {roomCode || "—"}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handleCopyRoomCode}
                      className={`inline-flex items-center gap-1.5 px-3 h-9 rounded-xl border text-xs font-semibold whitespace-nowrap transition-colors ${t.controlBg}`}
                    >
                      {copiedCode ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                          <span>Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy Code</span>
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={handleCopyInviteLink}
                      className={`inline-flex items-center gap-1.5 px-3 h-9 rounded-xl border text-xs font-semibold whitespace-nowrap transition-colors ${t.controlBg}`}
                    >
                      {copiedLink ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                          <span>Link Copied!</span>
                        </>
                      ) : (
                        <>
                          <Share2 className="w-3.5 h-3.5" />
                          <span>Copy Link</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Connected Collaborators */}
                <div>
                  <p
                    className={`text-[11px] uppercase tracking-wider font-semibold mb-2 ${t.mutedText}`}
                  >
                    Active Collaborators ({connectedUsers.length})
                  </p>
                  {connectedUsers.length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                      {connectedUsers.map((member, index) => (
                        <div
                          key={member.id || index}
                          className={`inline-flex items-center gap-2 pl-1.5 pr-3 py-1 rounded-full border text-xs font-medium ${t.userPill}`}
                        >
                          <span
                            className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-bold shrink-0 ${
                              AVATAR_COLORS[index % AVATAR_COLORS.length]
                            }`}
                          >
                            {(member.name || "?").charAt(0).toUpperCase()}
                          </span>
                          <span>{member.name}</span>
                          {member.id === user.id && (
                            <span className={`text-[10px] ${t.mutedText}`}>
                              (you)
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className={`text-xs ${t.mutedText}`}>
                      No users connected yet.
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
};

export default CodeEditor;
