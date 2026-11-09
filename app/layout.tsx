import type { Metadata, Viewport } from "next";
import "./globals.css";
import JsonLd from "@/components/JsonLd";

const siteUrl = "https://whitesealabs.com";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f6f7f4",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "WhiteSea Labs — Digital products, thoughtfully engineered",
    template: "%s — WhiteSea Labs",
  },
  description:
    "WhiteSea Labs is an independent digital engineering studio creating thoughtful websites, software products and intelligent business systems.",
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
    title: "WhiteSea Labs — Digital products, thoughtfully engineered",
    description:
      "We make complex ideas feel simple through thoughtful design and precise engineering.",
    images: [
      {
        url: "/work-stage-robot-v2.png",
        width: 1600,
        height: 900,
        alt: "WhiteSea Labs — digital engineering studio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "WhiteSea Labs",
    description: "Digital products, thoughtfully engineered.",
    images: ["/work-stage-robot-v2.png"],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <JsonLd siteUrl={siteUrl} />
        {children}
      </body>
    </html>
  );
}
