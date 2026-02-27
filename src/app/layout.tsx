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
  title: {
    default: "Ayushmann Events & FX | Wedding & Event Planner",
    template: "%s | Ayushmann Events & FX",
  },
  description:
    "Ayushmann Events & FX helps you plan unforgettable weddings and events with end-to-end management, décor, stage, sound & lighting, and special FX.",
  applicationName: "Ayushmann Events & FX",
  keywords: [
    "Ayushmann Events",
    "Ayushmann Events & FX",
    "wedding planner",
    "event management",
    "Indore",
    "Madhya Pradesh",
    "sound and lighting",
    "decor",
    "stage",
    "special effects",
  ],
  openGraph: {
    title: "Ayushmann Events & FX",
    description:
      "Wedding & event planning with décor, stage, sound & lighting, and special FX.",
    type: "website",
  },
  icons: {
    icon: "/logo.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
