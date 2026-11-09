import type { Metadata, Viewport } from "next";
import "./globals.css";
import JsonLd from "@/components/JsonLd";
import WhatsAppButton from "@/components/WhatsAppButton";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://whitesealabs.com";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#f7f7f4",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "WhiteSea Labs | Digital Engineering for Businesses",
    template: "%s | WhiteSea Labs",
  },
  description:
    "We design and build digital products, intelligent systems and business software that make work simpler and help good businesses move forward.",
  applicationName: "WhiteSea Labs",
  alternates: { canonical: "/" },
  icons: {
    icon: [{ url: "/favicon.ico", sizes: "any" }, { url: "/icon.png", sizes: "512x512" }],
    apple: "/icon.png",
  },
  keywords: [
    "WhiteSea Labs",
    "software engineering",
    "AI automation",
    "web applications",
    "business software",
  ],
  authors: [{ name: "WhiteSea Labs", url: siteUrl }],
  creator: "WhiteSea Labs",
  publisher: "WhiteSea Labs",
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "WhiteSea Labs",
    title: "WhiteSea Labs — Digital Engineering for Businesses",
    description: "Thoughtful technology. Meaningful progress.",
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "WhiteSea Labs" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "WhiteSea Labs",
    description: "Digital engineering for businesses.",
    images: ["/opengraph-image.png"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <JsonLd siteUrl={siteUrl} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Manrope:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen flex flex-col">
        {children}
        <WhatsAppButton />
      </body>
    </html>
  );
}
