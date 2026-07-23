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
  title: "voxharness — automated testing for voice AI agents",
  description:
    "voxharness calls your voice agent, plays the customer in Hindi/Kannada/Telugu/Tamil, and scores every response for latency, repetition, and naturalness. Zero humans.",
  metadataBase: new URL("https://voxharness-web.vercel.app"),
  openGraph: {
    title: "voxharness",
    description:
      "It calls your voice agent, plays the customer, and scores every response. Zero humans. Built from shipping production voice AI at Inverix.",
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
