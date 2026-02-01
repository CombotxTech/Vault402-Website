import type { Metadata } from "next";
import { Instrument_Serif, Onest } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "./contexts/ThemeContext";
import Navbar from "./components/Navbar";

const instrumentSerif = Instrument_Serif({
  weight: ["400"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-serif",
});

const onest = Onest({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "Vault402 | x402 Payment Protocol",
  description:
    "Enable your Agent to spend and earn money autonomously. The x402 payment protocol for AI agents on Solana.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${instrumentSerif.variable} ${onest.variable}`}>
      <body>
        <ThemeProvider>
          <div className="min-h-screen bg-black dark:bg-white transition-colors flex flex-col">
            <Navbar />
            <main className="flex-grow">{children}</main>
            <footer className="py-12 px-6 border-t border-brand-grey/30 dark:border-brand-grey/70">
              <div className="max-w-5xl mx-auto space-y-6">
                {/* Social Links */}
                <div className="flex justify-center gap-6">
                  <a
                    href="https://x.com/Vault_x402"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-brand-grey dark:text-brand-grey/80 hover:text-brand-red transition-colors"
                    aria-label="X (Twitter)"
                  >
                    <svg
                      className="w-5 h-5"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                  </a>
                  <a
                    href="https://github.com/CombotxTech/vault402"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-brand-grey dark:text-brand-grey/80 hover:text-brand-red transition-colors"
                    aria-label="GitHub"
                  >
                    <svg
                      className="w-5 h-5"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.137 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
                    </svg>
                  </a>
                  <a
                    href="https://npmjs.com/package/vault402"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-brand-grey dark:text-brand-grey/80 hover:text-brand-red transition-colors"
                    aria-label="NPM"
                  >
                    <svg
                      className="w-5 h-5"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M0 7.334v8h6.666v1.332H12v-1.332h12v-8H0zm6.666 6.664H5.334v-4H3.999v4H1.335V8.667h5.331v5.331zm4 0v1.336H8.001V8.667h5.334v5.332h-2.669v-.001zm12.001 0h-1.33v-4h-1.336v4h-1.335v-4h-1.33v4h-2.671V8.667h8.002v5.331zM10.665 10H12v2.667h-1.335V10z" />
                    </svg>
                  </a>
                </div>

                {/* Tagline */}
                <p className="text-brand-grey dark:text-brand-grey/80 text-sm font-sans tracking-widest uppercase text-center">
                  Built for the machine-to-machine economy • x402 Protocol
                </p>
              </div>
            </footer>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
