import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import MotionProvider from "@/components/MotionProvider";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

export const viewport: Viewport = {
  themeColor: "#4f46e5",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://ugcadsportfolio.com"),
  title: "Muhammad Uzair Hayat | AI-Powered UGC Ads Creator",
  description:
    "AI-Powered UGC Ads That Feel Real & Convert Better. High-converting short-form video ads for TikTok, Instagram Reels, and Meta campaigns for Shopify, Daraz & E-Commerce brands.",
  keywords: [
    "AI UGC Ads",
    "UGC Video Creator",
    "TikTok Video Ads",
    "Instagram Reels Ads",
    "Meta Ads Creatives",
    "E-commerce Video Ads",
    "Shopify Ads Pakistan",
    "Daraz Ad Creatives"
  ],
  authors: [{ name: "Muhammad Uzair Hayat" }],
  openGraph: {
    title: "Muhammad Uzair Hayat | AI-Powered UGC Ads Creator",
    description:
      "Short, native-style AI UGC video ads that convert for TikTok, Reels, and Meta.",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // JSON-LD Structured Data for SEO
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Muhammad Uzair Hayat",
    jobTitle: "AI-Powered UGC Ad Creator",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Rawalpindi",
      addressCountry: "Pakistan",
    },
    email: "mailto:m.uzairhayatofficial@gmail.com",
    url: "https://ugcadsportfolio.com",
    knowsAbout: ["AI UGC Ads", "TikTok Ads", "Instagram Reels Ads", "Meta Ads", "Direct Response Scripting"],
  };

  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${plusJakarta.variable} font-sans antialiased bg-slate-50 text-slate-900 selection:bg-brand-500 selection:text-white`}>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
