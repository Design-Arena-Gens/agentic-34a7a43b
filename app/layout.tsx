import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Agentic CLI Control Deck",
  description: "A cinematic control interface for orchestrating multi-agent performances."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
