"use client";

import React from "react";
import Link from "next/link";
import CodeWindow from "../components/CodeWindow";

export default function DocsPage() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-20">
      <div className="space-y-16">
        {/* Header */}
        <div className="space-y-4">
          <h1 className="text-5xl md:text-6xl font-serif text-brand-white dark:text-black">
            Documentation
          </h1>
          <p className="text-lg text-brand-grey dark:text-brand-grey/80">
            Everything you need to integrate the x402 Payment Protocol into your
            agent.
          </p>
        </div>

        {/* Quick Start */}
        <section className="space-y-6">
          <h2 className="text-3xl font-serif text-brand-white dark:text-black">
            Quick Start
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            {/* For Humans */}
            <div className="bg-brand-grey/5 dark:bg-brand-grey/10 border border-brand-grey/20 dark:border-brand-grey/70 rounded-2xl p-8 space-y-4 min-w-0">
              <h3 className="text-xl font-bold text-brand-white dark:text-black">
                Development (Humans)
              </h3>
              <p className="text-sm text-brand-grey dark:text-brand-grey/80">
                Install the library in your Node.js project.
              </p>
              <CodeWindow title="Terminal">
                <code className="text-sm text-green-400 dark:text-green-600 font-mono">
                  npm install vault402
                </code>
              </CodeWindow>
            </div>

            {/* For Agents */}
            <div className="bg-brand-grey/5 dark:bg-brand-grey/10 border border-brand-grey/20 dark:border-brand-grey/70 rounded-2xl p-8 space-y-4 min-w-0">
              <h3 className="text-xl font-bold text-brand-white dark:text-black">
                Agent Setup (Autonomous)
              </h3>
              <p className="text-sm text-brand-grey dark:text-brand-grey/80">
                Give your agent these instructions to self-install:
              </p>
              <CodeWindow title="Terminal">
                <code className="text-sm text-green-400 dark:text-green-600 font-mono">
                  curl -fsSL https://vault402.network/install.sh | bash
                </code>
              </CodeWindow>
              <p className="text-xs text-brand-grey/60 dark:text-brand-grey/50 italic">
                This script installs the library and generates a wallet
                automatically.
              </p>
            </div>
          </div>
        </section>

        {/* For Sellers */}
        <section className="space-y-6">
          <h2 className="text-3xl font-serif text-brand-white dark:text-black">
            For Sellers: Protect Your APIs
          </h2>
          <p className="text-brand-grey dark:text-brand-grey/80">
            Gate your API behind a payment wall in 3 lines of code.
          </p>

          <CodeWindow title="server.ts">
            <code className="text-sm text-brand-white dark:text-black font-mono whitespace-pre">
              {`import { requirePayment } from 'vault402';

app.get('/premium-data',
  requirePayment(1.0, 'USDC', 'YOUR_WALLET'),
  (req, res) => res.json({ data: '...' })
);`}
            </code>
          </CodeWindow>
          <p className="text-sm text-brand-grey dark:text-brand-grey/80 pl-2">
            That's it. Your API now requires 1 USDC payment on Solana Mainnet.
          </p>
        </section>

        {/* For Buyers */}
        <section className="space-y-6">
          <h2 className="text-3xl font-serif text-brand-white dark:text-black">
            For Buyers: Autonomous Payments
          </h2>
          <p className="text-brand-grey dark:text-brand-grey/80">
            Your agent automatically pays when it encounters a 402 response.
          </p>

          <CodeWindow title="agent.ts">
            <code className="text-sm text-brand-white dark:text-black font-mono whitespace-pre">
              {`import { agentFetch } from 'vault402';

const wallet = loadYourWallet();
const data = await agentFetch(url, wallet);
// Automatically pays if 402 is returned`}
            </code>
          </CodeWindow>
        </section>

        {/* Protocol Details */}
        <section className="space-y-6">
          <h2 className="text-3xl font-serif text-brand-white dark:text-black">
            How x402 Works
          </h2>

          <div className="space-y-4">
            <div className="flex gap-4 items-start">
              <span className="text-brand-red font-mono text-sm">01.</span>
              <p className="text-brand-grey dark:text-brand-grey/80">
                <strong>Agent requests data</strong> → Server responds with{" "}
                <code className="bg-brand-grey/20 px-2 py-1 rounded">
                  402 Payment Required
                </code>
              </p>
            </div>
            <div className="flex gap-4 items-start">
              <span className="text-brand-red font-mono text-sm">02.</span>
              <p className="text-brand-grey dark:text-brand-grey/80">
                <strong>Agent pays on Solana</strong> → Includes memo{" "}
                <code className="bg-brand-grey/20 px-2 py-1 rounded">
                  x402:/api/path
                </code>{" "}
                to bind payment to resource
              </p>
            </div>
            <div className="flex gap-4 items-start">
              <span className="text-brand-red font-mono text-sm">03.</span>
              <p className="text-brand-grey dark:text-brand-grey/80">
                <strong>Agent retries with proof</strong> → Header{" "}
                <code className="bg-brand-grey/20 px-2 py-1 rounded">
                  X-Payment-Hash: &lt;tx_signature&gt;
                </code>
              </p>
            </div>
            <div className="flex gap-4 items-start">
              <span className="text-brand-red font-mono text-sm">04.</span>
              <p className="text-brand-grey dark:text-brand-grey/80">
                <strong>Server verifies on-chain</strong> → Returns data if
                payment is valid
              </p>
            </div>
          </div>
        </section>

        {/* Key Features */}
        <section className="space-y-6">
          <h2 className="text-3xl font-serif text-brand-white dark:text-black">
            Protocol Features
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-6 bg-brand-grey/5 dark:bg-brand-grey/10 border border-brand-grey/20 dark:border-brand-grey/70 rounded-xl">
              <h3 className="font-bold text-brand-white dark:text-black mb-2">
                On-Chain Memos
              </h3>
              <p className="text-sm text-brand-grey dark:text-brand-grey/80">
                Every payment includes a memo binding it to the specific
                resource, preventing replay attacks.
              </p>
            </div>
            <div className="p-6 bg-brand-grey/5 dark:bg-brand-grey/10 border border-brand-grey/20 dark:border-brand-grey/70 rounded-xl">
              <h3 className="font-bold text-brand-white dark:text-black mb-2">
                USDC Payments
              </h3>
              <p className="text-sm text-brand-grey dark:text-brand-grey/80">
                Stable pricing in USD. Payments settle instantly on Solana
                Mainnet.
              </p>
            </div>
            <div className="p-6 bg-brand-grey/5 dark:bg-brand-grey/10 border border-brand-grey/20 dark:border-brand-grey/70 rounded-xl">
              <h3 className="font-bold text-brand-white dark:text-black mb-2">
                Autonomous
              </h3>
              <p className="text-sm text-brand-grey dark:text-brand-grey/80">
                No human intervention. Agents buy and sell automatically.
              </p>
            </div>
            <div className="p-6 bg-brand-grey/5 dark:bg-brand-grey/10 border border-brand-grey/20 dark:border-brand-grey/70 rounded-xl">
              <h3 className="font-bold text-brand-white dark:text-black mb-2">
                Micropayments
              </h3>
              <p className="text-sm text-brand-grey dark:text-brand-grey/80">
                Pay $0.001 per API call. Transaction fees ~$0.00025.
              </p>
            </div>
          </div>
        </section>

        {/* Links */}
        <section className="border-t border-brand-grey/20 dark:border-brand-grey/70 pt-12 space-y-4">
          <h2 className="text-2xl font-serif text-brand-white dark:text-black">
            Resources
          </h2>
          <div className="flex flex-wrap gap-4">
            <a
              href="https://github.com/CombotxTech/vault402"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-brand-white dark:bg-black text-brand-grey dark:text-brand-white rounded-full hover:bg-brand-red hover:text-white transition-all"
            >
              GitHub →
            </a>
            <a
              href="https://www.npmjs.com/package/vault402"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-brand-white dark:bg-black text-brand-grey dark:text-brand-white rounded-full hover:bg-brand-red hover:text-white transition-all"
            >
              NPM Package →
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
