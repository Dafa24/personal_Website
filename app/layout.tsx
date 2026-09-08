import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Albiyana Akbar Dafa Pradipa — Software Engineer",
  description: "Software engineering student focused on full stack development, user-centered digital solutions, and machine learning systems.",
  authors: [{ name: "Albiyana Akbar Dafa Pradipa" }],
  openGraph: {
    type: "website",
    url: "https://dafapradipa.vercel.app",
    title: "Albiyana Akbar Dafa Pradipa — Software Engineer",
    description: "Software engineering portfolio showcasing full stack and machine learning projects.",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fbfbfd" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen selection:bg-blue-500/20">
        <Navigation />
        <main>{children}</main>
      </body>
    </html>
  );
}
