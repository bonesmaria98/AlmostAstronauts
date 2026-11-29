import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CER Sorting Game | Claim, Evidence, Reasoning",
  description:
    "Sort sentences from informational text into claim, evidence, and reasoning — 5th grade reading practice.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen font-sans">{children}</body>
    </html>
  );
}
