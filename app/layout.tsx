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
            <footer className="py-12 px-6 border-t border-brand-grey/30 dark:border-brand-grey/70 text-center">
              <p className="text-brand-grey dark:text-brand-grey/80 text-sm font-sans tracking-widest uppercase">
                Built for the machine-to-machine economy • x402 Protocol
              </p>
            </footer>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
