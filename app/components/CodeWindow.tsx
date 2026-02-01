"use client";

import React from "react";

interface CodeWindowProps {
  children: React.ReactNode;
  title?: string;
  className?: string;
  allowWrap?: boolean;
}

export default function CodeWindow({
  children,
  title,
  className = "",
  allowWrap = false,
}: CodeWindowProps) {
  return (
    <div
      className={`bg-brand-grey/5 dark:bg-brand-grey/10 border border-brand-grey/20 dark:border-brand-grey/70 rounded-2xl overflow-hidden shadow-sm ${className}`}
    >
      {/* Mac Toolbar */}
      <div className="px-4 py-3 bg-brand-grey/10 dark:bg-brand-grey/5 border-b border-brand-grey/20 dark:border-brand-grey/30 flex items-center justify-between">
        <div className="flex gap-2">
          {/* Authentic macOS colors */}
          <div className="w-3 h-3 rounded-full bg-[#FF5F56] border border-[#E0443E]/50"></div>
          <div className="w-3 h-3 rounded-full bg-[#FFBD2E] border border-[#DEA123]/50"></div>
          <div className="w-3 h-3 rounded-full bg-[#27C93F] border border-[#1AAB29]/50"></div>
        </div>
        {title && (
          <span className="text-[10px] font-mono text-brand-grey/60 dark:text-brand-grey/50 tracking-wider uppercase">
            {title}
          </span>
        )}
        <div className="w-10"></div> {/* Spacer for centering */}
      </div>

      {/* Content */}
      <div className="bg-black dark:bg-white overflow-x-auto w-full">
        <div className="p-6 whitespace-pre">{children}</div>
      </div>
    </div>
  );
}
