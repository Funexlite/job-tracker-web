import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Familjen_Grotesk, Figtree } from "next/font/google";
import "./globals.css";

const figtree = Figtree({
  subsets: ["latin"], variable: "--font-figtree"
});
const familjen = Familjen_Grotesk({
  subsets: ["latin"], variable: "--font-familjen"
});

export const metadata: Metadata = {
  title: { default: "HireFlow", template: "%s | HireFlow" },
  description: "Track every job application from first click to offer"
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${figtree.variable} ${familjen.variable}`}>
      <body>{children}</body>
    </html>
  )
}