"use client";

import React, { useState } from "react";

export default function CopyContract() {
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
}
