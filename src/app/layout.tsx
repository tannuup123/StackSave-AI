import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "StackSave AI — Stop Overspending on AI Tools",
  description:
    "Audit your AI subscriptions like ChatGPT, Claude, Cursor, Copilot & Gemini. Detect overlapping tools, unnecessary plans, and wasted spend in minutes.",
  keywords: [
    "AI spend audit",
    "AI cost optimization",
    "ChatGPT savings",
    "AI subscription management",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-[family-name:var(--font-inter)]">
        {children}
      </body>
    </html>
  );
}
