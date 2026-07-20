import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import PillNav from "@/components/reactbits/pill-nav";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "M.Sanjay | Portfolio",
  description:
    "Debugger by day, coder by night. 3rd year CSE student crafting elegant solutions.",
  openGraph: {
    title: "M.Sanjay | Portfolio",
    description:
      "Debugger by day, coder by night. 3rd year CSE student crafting elegant solutions.",
    type: "website",
    locale: "en_US",
    siteName: "M.Sanjay Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "M.Sanjay | Portfolio",
    description:
      "Debugger by day, coder by night. 3rd year CSE student crafting elegant solutions.",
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
        <PillNav />
        {children}
      </body>
    </html>
  );
}
