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
  title: "HEALHUB - Transform Burnout Into Positivity",
  description: "The first mental health platform designed specifically for creators. Harness AI sentiment analysis to reinforce positivity and combat burnout. Trusted by 10,000+ creators.",
  keywords: ["mental health", "creator economy", "burnout", "AI sentiment analysis", "wellness", "positivity"],
  authors: [{ name: "HEALHUB" }],
  openGraph: {
    title: "HEALHUB - Transform Burnout Into Positivity",
    description: "AI-powered mental wellness platform for creators. Combat burnout and boost positivity.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "HEALHUB - Transform Burnout Into Positivity",
    description: "AI-powered mental wellness platform for creators.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="w-full">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased w-full overflow-x-hidden`}
      >
        {children}
      </body>
    </html>
  );
}
