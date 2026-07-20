import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import PillNav from "@/components/reactbits/pill-nav";
import ScrollProgressBar from "@/components/ui/scroll-progress-bar";
import Background from "@/components/ui/background";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "M.Sanjay | Computer Science & Engineering Portfolio",
  description:
    "3rd Year CSE Undergrad specializing in Full-Stack Web Development, Systems, and C++/Python engineering.",
  openGraph: {
    title: "M.Sanjay | Computer Science & Engineering Portfolio",
    description:
      "3rd Year CSE Undergrad specializing in Full-Stack Web Development, Systems, and C++/Python engineering.",
    url: "https://sanjay-portfolio-ruby.vercel.app",
    siteName: "M.Sanjay Portfolio",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "https://sanjay-portfolio-ruby.vercel.app/og-image.png",
        width: 1200,
        height: 630,
        alt: "M.Sanjay Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "M.Sanjay | Computer Science & Engineering Portfolio",
    description:
      "3rd Year CSE Undergrad specializing in Full-Stack Web Development, Systems, and C++/Python engineering.",
    images: ["https://sanjay-portfolio-ruby.vercel.app/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} dark`}
    >
      <body className="min-h-screen bg-zinc-950 text-zinc-100 font-sans antialiased">
        <Background />
        <ScrollProgressBar />
        <PillNav />
        {children}
      </body>
    </html>
  );
}
