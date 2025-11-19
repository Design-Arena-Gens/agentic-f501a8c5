import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Begin Again — Self-Forgiveness Rituals",
  description:
    "A dawn practice to release guilt, honor the lesson, and begin again with softness.",
  openGraph: {
    title: "Begin Again — Self-Forgiveness Rituals",
    description:
      "Guided reflections, breathwork, and affirmations to forgive who you were and choose who you are becoming.",
    url: "https://agentic-f501a8c5.vercel.app",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Begin Again — Self-Forgiveness Rituals",
    description:
      "Forgive the version of you who didn’t know yet. Begin again with guided prompts and affirmations.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} min-h-screen bg-slate-950 text-slate-100 antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
