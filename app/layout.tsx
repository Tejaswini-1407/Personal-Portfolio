import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geist = Geist({ variable: "--font-geist", subsets: ["latin"] });
const mono = Geist_Mono({ variable: "--font-mono", subsets: ["latin"] });

const deploymentHost =
  process.env.VERCEL_PROJECT_PRODUCTION_URL ??
  process.env.VERCEL_URL ??
  "localhost:3000";
const siteUrl = deploymentHost.startsWith("http")
  ? deploymentHost
  : `https://${deploymentHost}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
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
  alternates: { canonical: "/" },
  openGraph: {
    title: "Kumbha Sai Lakshmi Tejaswini | Portfolio",
    description: "Computer Science student and aspiring full-stack web developer.",
    type: "website",
    url: "/",
    siteName: "Kumbha Sai Lakshmi Tejaswini Portfolio",
    images: [{ url: "/og.png", width: 1795, height: 909, alt: "Kumbha Sai Lakshmi Tejaswini - Computer Science Student and Full-Stack Web Developer" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kumbha Sai Lakshmi Tejaswini | Portfolio",
    description: "Computer Science student and aspiring full-stack web developer.",
    images: ["/og.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#080912",
  colorScheme: "dark",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${geist.variable} ${mono.variable}`}>{children}</body>
    </html>
  );
}
