import type { Metadata, Viewport } from "next";
import "./globals.css";
import JsonLd from "@/components/JsonLd";

const siteUrl = "https://whitesealabs.com";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FAFAF8",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "WhiteSea Labs | AI, Software Engineering & Business Automation",
    template: "%s — WhiteSea Labs",
  },
  description: "WhiteSea Labs helps businesses move forward with AI integration, intelligent automation, custom web applications, and mobile software engineering.",
  applicationName: "WhiteSea Labs",
  alternates: { canonical: "/" },
  icons: {
    icon: [{ url: "/icon.png", sizes: "512x512", type: "image/png" }],
    apple: "/icon.png",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "WhiteSea Labs",
    title: "WhiteSea Labs | Technology That Moves Business Forward",
    description: "Digital engineering for businesses. AI integration, custom software, and intelligent automation.",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "WhiteSea Labs — Digital engineering for businesses" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "WhiteSea Labs | Technology That Moves Business Forward",
    description: "AI integration, custom software, and intelligent automation for businesses.",
    images: ["/og-image.png"],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body><JsonLd siteUrl={siteUrl}/>{children}</body>
    </html>
  );
}
