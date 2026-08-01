import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geist = Geist({ variable: "--font-geist", subsets: ["latin"] });
const mono = Geist_Mono({ variable: "--font-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Kumbha Sai Lakshmi Tejaswini | Full-Stack Web Developer",
  description:
    "Portfolio of Kumbha Sai Lakshmi Tejaswini, a Computer Science student and aspiring full-stack web developer building AI-powered applications and thoughtful web experiences.",
  keywords: [
    "Kumbha Sai Lakshmi Tejaswini",
    "Full-Stack Web Developer",
    "Computer Science Student",
    "React Developer",
    "Portfolio",
  ],
  authors: [{ name: "Kumbha Sai Lakshmi Tejaswini" }],
  openGraph: {
    title: "Kumbha Sai Lakshmi Tejaswini | Portfolio",
    description: "Computer Science student and aspiring full-stack web developer.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${geist.variable} ${mono.variable}`}>{children}</body>
    </html>
  );
}
