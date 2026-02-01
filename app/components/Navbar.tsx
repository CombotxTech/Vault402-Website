"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useTheme } from "../contexts/ThemeContext";

const CopyContract = () => {
  const [copied, setCopied] = useState(false);
  const CA = "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v"; // USDC Mint (Mainnet)

  const handleCopy = () => {
    navigator.clipboard.writeText(CA);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      onClick={handleCopy}
      className="flex items-center gap-2 group cursor-pointer"
    >
      <span className="text-[10px] uppercase tracking-widest text-brand-white dark:text-black group-hover:text-brand-red transition-colors font-bold">
        {copied ? "Copied!" : "CA: EPjF...Dtv1"}
      </span>
      {!copied && (
        <svg
          className="w-3 h-3 text-brand-grey dark:text-brand-grey/60 group-hover:text-brand-red transition-colors"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
          />
        </svg>
      )}
    </button>
  );
};

const Navbar: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-black/80 dark:bg-white/80 backdrop-blur-md border-b border-brand-grey/20 dark:border-brand-grey/70 px-6 py-4 transition-colors">
      <div className="flex justify-between items-center">
        <Link href="/" className="flex items-start gap-1 group">
          <span className="text-2xl font-serif italic tracking-tight text-brand-white dark:text-black group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:via-brand-red group-hover:to-white group-hover:dark:from-black group-hover:dark:via-brand-red group-hover:dark:to-black group-hover:animate-shimmer group-hover:bg-[length:200%_auto] transition-all duration-300">
            Vault402.
          </span>
          <span className="text-[10px] font-sans font-bold uppercase tracking-tighter opacity-50 mt-1 text-brand-white dark:text-black">
            Beta
          </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-6 items-center">
          <CopyContract />
          <Link
            href="/docs"
            className="px-5 py-2 bg-brand-white dark:bg-black text-brand-grey dark:text-brand-white text-xs font-bold uppercase tracking-wide rounded-full hover:bg-brand-red hover:text-white transition-all shadow-lg shadow-white/5 dark:shadow-black/20 border border-transparent dark:border-black"
          >
            Try Now
          </Link>
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-brand-grey/20 dark:hover:bg-brand-grey/10 transition-colors"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? (
              <svg
                className="w-5 h-5 text-brand-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
                />
              </svg>
            ) : (
              <svg
                className="w-5 h-5 text-black"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
                />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Toggle */}
        <div className="flex items-center gap-4 md:hidden">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-brand-grey/20 dark:hover:bg-brand-grey/10 transition-colors"
          >
            {theme === "dark" ? (
              <svg
                className="w-5 h-5 text-brand-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
                />
              </svg>
            ) : (
              <svg
                className="w-5 h-5 text-black"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
                />
              </svg>
            )}
          </button>
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="p-2 text-brand-white dark:text-black"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16m-7 6h7"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden pt-4 pb-2 border-t border-brand-grey/10 dark:border-brand-grey/30 mt-4 space-y-4 animate-in fade-in slide-in-from-top-2">
          <div className="flex justify-center">
            <CopyContract />
          </div>
          <Link
            href="/docs"
            className="block w-full py-3 bg-brand-white dark:bg-black text-brand-grey dark:text-brand-white text-center font-bold uppercase tracking-wide text-xs rounded-lg hover:bg-brand-red hover:text-white transition-colors"
          >
            Try Now
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
