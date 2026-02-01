"use client";

import React from "react";
import CodeWindow from "../components/CodeWindow";

export default function ExamplesPage() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-20 space-y-16">
      <div className="space-y-4">
        <h1 className="text-5xl md:text-6xl font-serif text-brand-white dark:text-black">
          Examples
        </h1>
        <p className="text-lg text-brand-grey dark:text-brand-grey/80">
          Real-world use cases for the x402 protocol.
        </p>
      </div>

      {/* Example 1: Selling Data */}
      <section className="space-y-6">
        <h2 className="text-3xl font-serif text-brand-white dark:text-black">
          Example 1: Sell Premium Data
        </h2>
        <p className="text-brand-grey dark:text-brand-grey/80">
          You have proprietary market data. Charge agents 0.50 USDC per request.
        </p>

        <CodeWindow title="server.ts">
          <code className="text-sm text-brand-white dark:text-black font-mono whitespace-pre">
            {`import express from 'express';
import { requirePayment } from 'vault402';

const app = express();
const TREASURY = 'YourSolanaWalletAddress';

app.get('/api/market-data',
  requirePayment(0.50, 'USDC', TREASURY),
  (req, res) => {
    res.json({
      btc: 98420,
      eth: 3200,
      timestamp: Date.now()
    });
  }
);

app.listen(3000);`}
          </code>
        </CodeWindow>
      </section>

      {/* Example 2: Buying Data */}
      <section className="space-y-6">
        <h2 className="text-3xl font-serif text-brand-white dark:text-black">
          Example 2: Agent Buys Data Autonomously
        </h2>
        <p className="text-brand-grey dark:text-brand-grey/80">
          Your agent needs weather data to make decisions. It pays
          automatically.
        </p>

        <CodeWindow title="agent.ts">
          <code className="text-sm text-brand-white dark:text-black font-mono whitespace-pre">
            {`import { agentFetch } from 'vault402';
import { Keypair } from '@solana/web3.js';
import bs58 from 'bs58';

// Load wallet (from secure storage)
const secretKey = process.env.AGENT_WALLET_KEY;
const wallet = Keypair.fromSecretKey(
  bs58.decode(secretKey)
);

// Fetch (auto-pays if 402)
const response = await agentFetch(
  'https://api.weatheragent.ai/forecast',
  wallet
);

const weather = await response.json();
console.log(weather);
// { temp: 72, conditions: "sunny" }`}
          </code>
        </CodeWindow>
      </section>

      {/* Example 3: Tiered Pricing */}
      <section className="space-y-6">
        <h2 className="text-3xl font-serif text-brand-white dark:text-black">
          Example 3: Tiered Pricing
        </h2>
        <p className="text-brand-grey dark:text-brand-grey/80">
          Offer different tiers at different prices.
        </p>

        <CodeWindow title="server.ts">
          <code className="text-sm text-brand-white dark:text-black font-mono whitespace-pre">
            {`const WALLET = 'YourAddress';

// Basic tier: 0.10 USDC
app.get('/api/basic',
  requirePayment(0.10, 'USDC', WALLET),
  (req, res) => res.json({ tier: 'basic', data: '...' })
);

// Premium tier: 1.00 USDC
app.get('/api/premium',
  requirePayment(1.00, 'USDC', WALLET),
  (req, res) => res.json({ tier: 'premium', data: '...' })
);

// Enterprise tier: 10.00 USDC
app.get('/api/enterprise',
  requirePayment(10.00, 'USDC', WALLET),
  (req, res) => res.json({ tier: 'enterprise', data: '...' })
);`}
          </code>
        </CodeWindow>
      </section>

      {/* Protocol Note */}
      <section className="border-t border-brand-grey/20 dark:border-brand-grey/70 pt-12 space-y-4">
        <h3 className="text-2xl font-serif text-brand-white dark:text-black">
          How It Works Under the Hood
        </h3>
        <div className="space-y-3 text-brand-grey dark:text-brand-grey/80">
          <p>
            When an agent calls{" "}
            <code className="bg-brand-grey/20 px-2 py-1 rounded">
              agentFetch()
            </code>
            :
          </p>
          <ol className="list-decimal list-inside space-y-2 ml-4">
            <li>
              First request → Server responds{" "}
              <code className="bg-brand-grey/20 px-2 py-1 rounded">402</code>
            </li>
            <li>Agent reads invoice (price, destination, currency)</li>
            <li>
              Agent creates Solana transaction with USDC transfer + memo{" "}
              <code className="bg-brand-grey/20 px-2 py-1 rounded">
                x402:/api/path
              </code>
            </li>
            <li>
              Agent retries with header{" "}
              <code className="bg-brand-grey/20 px-2 py-1 rounded">
                X-Payment-Hash: &lt;signature&gt;
              </code>
            </li>
            <li>Server verifies on-chain → Returns data if valid</li>
          </ol>
          <p className="text-sm italic pt-4">
            All automatic. No human intervention. Pure machine commerce.
          </p>
        </div>
      </section>
    </div>
  );
}
