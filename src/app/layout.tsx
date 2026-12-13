import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";

const grotesk = Space_Grotesk({ subsets: ["latin"], weight: ["500", "700"], display: "swap", variable: "--font-grotesk" });

export const metadata: Metadata = {
  title: "Replay · lean.trading",
  description: "Rebuild any Solana token from the chain and play back what any wallet did on it.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={grotesk.variable}>
      <body>
        <main className="mx-auto w-full max-w-[1200px] px-4 sm:px-6">
          {children}
        </main>
        <Analytics />
      </body>
    </html>
  );
}
