import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { MotionConfig } from "framer-motion";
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
      "Your voice agent is only as good as your last test. voxharness calls it, plays the customer, and scores every response. Zero humans.",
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
      <body className="min-h-screen bg-bg text-fg antialiased">
        <MotionConfig reducedMotion="user">{children}</MotionConfig>
      </body>
    </html>
  );
}
