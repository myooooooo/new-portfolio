import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Zineb Anssafou — The Neon Canvas",
  description:
    "Digital Designer & Visual Storyteller. Portfolio by Zineb Anssafou — Illustration, Creative Code & Community.",
  keywords: [
    "Zineb Anssafou",
    "portfolio",
    "digital designer",
    "illustrator",
    "procreate",
    "cyberpunk",
    "Y2K",
    "creative developer",
  ],
  openGraph: {
    title: "Zineb Anssafou — The Neon Canvas",
    description: "Digital Designer & Visual Storyteller",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="dark">
      <body className="bg-void text-text-primary antialiased">
        {children}
      </body>
    </html>
  );
}
