import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Albiyana Akbar Dafa Pradipa | Software Engineer & UI/UX Enthusiast",
  description: "Portfolio website showcasing projects, experience, and skills in software engineering and UI/UX design.",
  keywords: ["Software Engineer", "UI/UX Designer", "Full Stack Developer", "Portfolio", "Next.js", "React", "TypeScript"],
  authors: [{ name: "Albiyana Akbar Dafa Pradipa" }],
  openGraph: {
    type: "website",
    url: "https://dafapradipa.vercel.app",
    title: "Albiyana Akbar Dafa Pradipa | Software Engineer & UI/UX Enthusiast",
    description: "Portfolio website showcasing projects, experience, and skills in software engineering and UI/UX design.",
    images: ["/images/og-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Albiyana Akbar Dafa Pradipa | Software Engineer & UI/UX Enthusiast",
    description: "Portfolio website showcasing projects, experience, and skills in software engineering and UI/UX design.",
    images: ["/images/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} scroll-smooth`}>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <meta name="theme-color" content="#3b82f6" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
      </head>
      <body className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 antialiased">
        <Navigation />
        <main>{children}</main>
      </body>
    </html>
  );
}
