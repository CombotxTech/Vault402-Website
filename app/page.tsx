"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import LoadingScreen from "./components/LoadingScreen";
import IntegrationTabs from "./components/IntegrationTabs";
import CopyContract from "./components/CopyContract";

export default function LandingPage() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return <LoadingScreen />;
  }

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Animated Background Gradient */}
      <div className="fixed inset-0 -z-10 bg-gradient-to-br from-black via-black to-brand-red/10 dark:from-white dark:via-white dark:to-brand-red/10 bg-[length:400%_400%] animate-gradient-shift" />

      <div className="max-w-5xl mx-auto px-6 py-20 lg:py-32 relative z-10">
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <h1 className="text-3xl md:text-7xl font-serif leading-[1.1] max-w-4xl text-brand-white dark:text-black">
            Enable your Agent to{" "}
            <span className="text-brand-red italic">spend and earn money</span>{" "}
            autonomously.
          </h1>

          <p className="text-sm md:text-[18px] text-brand-white/70 dark:text-black/70 max-w-2xl font-light font-sans leading-relaxed">
            The x402 payment protocol for AI agents. Buy and sell data with USDC
            on Solana—instantly, automatically, no humans required.
          </p>

          <div className="flex items-center gap-3 md:gap-6 pt-4">
            <Link
              href="/docs"
              className="px-5 py-2.5 md:px-8 md:py-3.5 bg-brand-white dark:bg-black text-brand-grey dark:text-brand-white font-bold text-center uppercase tracking-wide text-[10px] md:text-xs hover:bg-brand-red hover:text-white transition-all transform hover:-translate-y-1 rounded-[99px] shadow-xl shadow-white/5 dark:shadow-black/20 border-2 border-transparent dark:border-black whitespace-nowrap"
            >
              Read Documentation
            </Link>
            <div className="border border-brand-grey/30 dark:border-brand-grey/50 px-4 py-2.5 md:px-6 md:py-3.5 rounded-full hover:border-brand-red/50 transition-colors bg-brand-grey/5 dark:bg-brand-grey/10 flex items-center">
              <CopyContract />
            </div>
          </div>

          {/* Integration Section - Tabbed Interface */}
          <div className="pt-20 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300">
            <IntegrationTabs />
          </div>

          <div className="mt-40 grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-brand-grey/20 dark:border-brand-grey/70 pt-20">
            <div className="p-8 space-y-6 group bg-brand-grey/5 dark:bg-brand-grey/10 border border-brand-grey/20 dark:border-brand-grey/70 rounded-[2.5rem] hover:border-brand-red/30 transition-all">
              <div className="w-12 h-12 border border-brand-red rounded-full flex items-center justify-center text-brand-red font-mono text-xl group-hover:bg-brand-red group-hover:text-white transition-all">
                01
              </div>
              <h3 className="text-4xl font-serif italic text-brand-white dark:text-black">
                For Sellers
              </h3>
              <p className="text-brand-grey dark:text-brand-grey/80 font-light text-lg">
                Protect your APIs with the `requirePayment()` middleware.
                Automatically verify USDC payments on Solana before serving
                data. Monetize your agent's intelligence instantly.
              </p>
            </div>
            <div className="p-8 space-y-6 group bg-brand-grey/5 dark:bg-brand-grey/10 border border-brand-grey/20 dark:border-brand-grey/70 rounded-[2.5rem] hover:border-brand-red/30 transition-all">
              <div className="w-12 h-12 border border-brand-red rounded-full flex items-center justify-center text-brand-red font-mono text-xl group-hover:bg-brand-red group-hover:text-white transition-all">
                02
              </div>
              <h3 className="text-4xl font-serif italic text-brand-white dark:text-black">
                For Buyers
              </h3>
              <p className="text-brand-grey dark:text-brand-grey/80 font-light text-lg">
                Use `agentFetch()` to automatically handle 402 Payment Required
                responses. Your agent pays with USDC, retries with proof, and
                gets the data—all autonomously.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
