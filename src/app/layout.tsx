import type { Metadata } from "next";
import { Geist, Host_Grotesk, Instrument_Sans, Inter } from "next/font/google";
import "./globals.css";
import { SITE_CONTENT } from "@/content/site";

const hostGrotesk = Host_Grotesk({
  variable: "--font-host-grotesk",
  weight: ["500", "600", "700"],
  subsets: ["latin"],
  display: "swap",
});

const instrumentSans = Instrument_Sans({
  variable: "--font-instrument-sans",
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  display: "swap",
});

const geist = Geist({
  variable: "--font-geist",
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  axes: ["opsz"],
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: SITE_CONTENT.seo.title,
  description: SITE_CONTENT.seo.description,
  openGraph: {
    title: SITE_CONTENT.seo.title,
    description: SITE_CONTENT.seo.description,
    type: "website",
    images: [{ url: SITE_CONTENT.hero.vanImage }],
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
      className={`${hostGrotesk.variable} ${instrumentSans.variable} ${geist.variable} ${inter.variable}`}
    >
      <body className="min-h-screen bg-white text-[#061D13] antialiased">
        {children}
      </body>
    </html>
  );
}
