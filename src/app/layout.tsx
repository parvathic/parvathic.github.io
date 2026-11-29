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
  title: "Parvathi Chandrasekhar | Senior Backend Software Engineer",
  description:
    "Senior backend software engineer with 7+ years building scalable Python services, distributed backends, and AI agent platforms at Broadcom and VMware.",
  openGraph: {
    title: "Parvathi Chandrasekhar | Senior Backend Software Engineer",
    description:
      "7+ years building scalable Python services, distributed backends, and AI agent platforms at Broadcom & VMware.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Parvathi Chandrasekhar | Senior Backend Software Engineer",
    description:
      "7+ years building scalable Python services, distributed backends, and AI agent platforms at Broadcom & VMware.",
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
