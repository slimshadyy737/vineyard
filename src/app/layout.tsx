import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Terroir Monitor — Precision Micro-Climate Intelligence",
  description: "AI-driven micro-climate monitoring for boutique vineyards and distilleries. Know your terroir down to the 10-meter patch.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-slate-50 text-slate-900 antialiased min-h-screen">{children}</body>
    </html>
  );
}
