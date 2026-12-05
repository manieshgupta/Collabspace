import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowRight, Sparkles } from "lucide-react";
import logoSvg from "../../assets/collabspace.svg";

const NAV_LINKS = [
  { label: "Live Preview", href: "#live-demo" },
  { label: "Features", href: "#features" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Who It's For", href: "#use-cases" },
  { label: "FAQ", href: "#faq" },
];

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  return (
    <header className="fixed top-0 inset-x-0 z-50 px-3 sm:px-6 pt-3 sm:pt-4 pointer-events-none">
      <div className="max-w-7xl mx-auto pointer-events-auto">
        <nav
          aria-label="Primary Navigation"
          className={`flex items-center justify-between gap-3 px-4 sm:px-6 h-16 rounded-2xl transition-all duration-300 ${
            scrolled
              ? "bg-surface-900/85 backdrop-blur-xl border border-white/10 shadow-[0_16px_48px_-12px_rgba(0,0,0,0.75)]"
              : "bg-surface-900/55 backdrop-blur-md border border-white/[0.07]"
          }`}
        >
          {/* Brand Logo */}
          <a
            href="#top"
            className="flex items-center gap-2.5 shrink-0 min-h-[44px] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 rounded-lg"
          >
            <div className="relative flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-br from-brand-500/20 to-blue-500/20 border border-white/10">
              <img
                src={logoSvg}
                alt="CollabSpace logo"
                className="w-6 h-6 object-contain"
              />
            </div>
            <span className="font-display font-bold text-lg tracking-tight text-white">
              CollabSpace
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-3.5 py-2 text-sm font-medium text-slate-300 hover:text-white rounded-xl hover:bg-white/[0.06] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Desktop CTAs */}
          <div className="hidden md:flex items-center gap-2.5 shrink-0">
            <Link
              to="/join"
              className="inline-flex items-center justify-center px-4 min-h-[44px] text-sm font-medium text-slate-200 hover:text-white rounded-xl hover:bg-white/[0.07] transition-colors"
            >
              Join a Room
            </Link>
            <Link
              to="/room"
              className="group inline-flex items-center justify-center gap-2 px-5 min-h-[44px] text-sm font-semibold text-slate-950 bg-gradient-to-r from-brand-400 via-brand-500 to-sky-400 hover:brightness-110 rounded-xl shadow-[0_0_24px_-4px_rgba(1,201,179,0.55)] transition-all duration-200 active:scale-[0.98]"
            >
              <span>Open a Live Room</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl bg-white/[0.06] hover:bg-white/10 border border-white/10 text-slate-200 transition-colors"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </nav>
      </div>

      {/* Mobile Full-Width Dropdown Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="md:hidden mt-2 max-w-7xl mx-auto pointer-events-auto"
          >
            <div className="glass-panel rounded-2xl p-4 flex flex-col gap-1.5 shadow-2xl">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center px-4 min-h-[48px] text-base font-medium text-slate-200 hover:text-white hover:bg-white/[0.06] rounded-xl transition-colors"
                >
                  {link.label}
                </a>
              ))}

              <div className="h-px bg-white/10 my-2" />

              <Link
                to="/join"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center px-4 min-h-[48px] text-base font-medium text-slate-100 bg-white/[0.06] hover:bg-white/10 border border-white/10 rounded-xl transition-colors"
              >
                Join with a 6-Digit Code
              </Link>
              <Link
                to="/room"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 px-4 min-h-[48px] text-base font-semibold text-slate-950 bg-gradient-to-r from-brand-400 to-sky-400 rounded-xl shadow-lg shadow-brand-500/20 mt-1"
              >
                <Sparkles className="w-4 h-4" />
                <span>Open a Live Room</span>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
