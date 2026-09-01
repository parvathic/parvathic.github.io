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
  title: "Parvathi Chandrasekhar | Backend & Cloud Infrastructure Engineer",
  description:
    "Backend and cloud infrastructure engineer with 6+ years building enterprise-grade systems, AI agents, and scalable platforms at Broadcom and VMware.",
  openGraph: {
    title: "Parvathi Chandrasekhar | Backend & Cloud Infrastructure Engineer",
    description:
      "6+ years building enterprise-grade backends, AI agent workflows, and cloud infrastructure at Broadcom & VMware.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Parvathi Chandrasekhar | Backend & Cloud Infrastructure Engineer",
    description:
      "6+ years building enterprise-grade backends, AI agent workflows, and cloud infrastructure at Broadcom & VMware.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
