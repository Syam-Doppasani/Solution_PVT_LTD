import type { Metadata, Viewport } from "next";
import { Manrope, Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import JsonLd from "@/components/JsonLd";
import WhatsAppButton from "@/components/WhatsAppButton";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-brand",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-ui",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-editorial",
  weight: ["400", "600", "700", "900"],
  style: ["normal", "italic"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#0A0A0C",
};

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://whitesealabs.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "WhiteSea Labs | Engineered Software & AI Solutions",
    template: "%s | WhiteSea Labs",
  },
  description:
    "We engineer digital solutions for modern businesses. From custom web and mobile applications to AI systems, workflow automation, and browser tools, we craft technology around your operations.",
  applicationName: "WhiteSea Labs",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/favicon.png", type: "image/png", sizes: "32x32" },
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    shortcut: "/favicon.png",
    apple: "/favicon.png",
  },
  keywords: [
    "WhiteSea Labs",
    "WhiteSeaLabs",
    "whitesealabs.com",
    "custom software development",
    "web application engineering",
    "business automation",
    "AI solutions",
    "mobile app development",
    "Chrome extensions",
    "API and cloud development",
    "enterprise digital products",
    "AI workflow automation",
    "bespoke software engineering",
  ],
  authors: [{ name: "WhiteSea Labs", url: siteUrl }],
  creator: "WhiteSea Labs",
  publisher: "WhiteSea Labs",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  category: "technology",
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "WhiteSea Labs",
    title: "WhiteSea Labs — Engineered Software & AI Solutions",
    description:
      "Clear thinking. Precise engineering. Real business outcomes. Custom digital products tailored to business workflows.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "WhiteSea Labs — Engineered Software & AI Solutions",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "WhiteSea Labs | Engineered Software & AI Solutions",
    description:
      "Custom software, AI, automation, web, and mobile solutions for modern business operations.",
    images: ["/og-image.jpg"],
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || process.env.GOOGLE_SITE_VERIFICATION || undefined,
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
      className={`${manrope.variable} ${inter.variable} ${playfair.variable} h-full antialiased scroll-smooth`}
    >
      <head>
        <JsonLd siteUrl={siteUrl} />
      </head>
      <body className="min-h-full flex flex-col bg-[#FAFAF9] text-[#0A0A0C] selection:bg-amber-100 selection:text-[#0A0A0C]">
        {children}
        <WhatsAppButton />
      </body>
    </html>
  );
}

