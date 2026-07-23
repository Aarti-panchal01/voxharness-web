import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "voxharness — test your voice AI agent over real phone calls",
  description:
    "voxharness automatically tests your voice AI agent over real phone calls. Measures latency, repetition, and naturalness in Hindi, Kannada, Telugu, Tamil, and English.",
  metadataBase: new URL("https://voxharness.vercel.app"),
  openGraph: {
    title: "voxharness",
    description:
      "Stop manually picking up your own test calls. Automated voice-agent testing over real phone calls.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrains.variable}`}>
      <body className="min-h-screen bg-bg text-fg antialiased">{children}</body>
    </html>
  );
}
