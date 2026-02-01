"use client";

import { useState } from "react";
import CodeWindow from "./CodeWindow";

export default function IntegrationTabs() {
  const [activeTab, setActiveTab] = useState<"human" | "agent">("agent");

  return (
    <div className="w-full max-w-2xl">
      {/* Tab Buttons */}
      <div className="flex gap-2 mb-4">
        <button
          onClick={() => setActiveTab("human")}
          className={`px-6 py-2 rounded-full text-sm font-bold uppercase tracking-wide transition-all ${
            activeTab === "human"
              ? "bg-brand-red text-white"
              : "bg-brand-grey/20 text-brand-grey hover:bg-brand-grey/30"
          }`}
        >
          For Humans
        </button>
        <button
          onClick={() => setActiveTab("agent")}
          className={`px-6 py-2 rounded-full text-sm font-bold uppercase tracking-wide transition-all ${
            activeTab === "agent"
              ? "bg-brand-red text-white"
              : "bg-brand-grey/20 text-brand-grey hover:bg-brand-grey/30"
          }`}
        >
          For Agents
        </button>
      </div>

      {/* Tab Content */}
      <CodeWindow
        title={activeTab === "human" ? "Development" : "Agent Setup"}
        allowWrap={true}
      >
        {activeTab === "human" ? (
          <div className="md:px-4">
            <h4 className="text-xl font-serif text-brand-white dark:text-black mb-2">
              Integrate in 60 Seconds
            </h4>
            <p className="text-sm text-brand-grey/60 dark:text-brand-grey/70 mb-6 font-light">
              Add x402 payments to your agent in three simple steps.
            </p>

            <ul className="space-y-4 font-mono text-xs text-brand-grey/80 dark:text-brand-grey">
              <li className="flex gap-4">
                <span className="text-brand-red">01.</span>
                <span className="break-all">npm install vault402</span>
              </li>
              <li className="flex gap-4">
                <span className="text-brand-red">02.</span>
                <span className="break-all">
                  import {"{ agentFetch }"} from 'vault402'
                </span>
              </li>
              <li className="flex gap-4">
                <span className="text-brand-red">03.</span>
                <span className="break-all">
                  const data = await agentFetch(url, wallet)
                </span>
              </li>
            </ul>
          </div>
        ) : (
          <div className="md:px-4">
            <h4 className="text-xl font-serif text-brand-white dark:text-black mb-2">
              Agent Installation
            </h4>
            <p className="text-sm text-brand-grey/60 dark:text-brand-grey/70 mb-6 font-light">
              Send this command to your AI agent for autonomous setup.
            </p>

            <div className="space-y-4">
              <div className="bg-brand-grey/10 dark:bg-brand-grey/5 p-4 rounded-lg border border-brand-grey/10 overflow-x-auto">
                <code className="text-xs text-green-400 dark:text-green-600 font-mono whitespace-pre">
                  curl -fsSL https://vault402.network/install.sh | bash
                </code>
              </div>

              <div className="text-xs text-brand-grey/60 dark:text-brand-grey/70 space-y-2">
                <p>Or have your agent read the installation guide:</p>
                <a
                  href="https://github.com/CombotxTech/vault402/blob/main/install.md"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand-red hover:underline block truncate"
                >
                  → github.com/CombotxTech/vault402/blob/main/install.md
                </a>
              </div>
            </div>
          </div>
        )}
      </CodeWindow>
    </div>
  );
}
