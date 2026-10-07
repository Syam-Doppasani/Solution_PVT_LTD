import type { Metadata, Viewport } from "next";
import { Manrope, Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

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

export const metadata: Metadata = {
  title: "TitanLabs.si | Engineered Software & AI Solutions",
  description:
    "We engineer digital solutions for modern businesses. From custom web and mobile applications to AI systems, workflow automation, and browser tools, we craft technology around your operations.",
  icons: {
    icon: [
      { url: "/logo.png?v=4" },
      { url: "/logo.png?v=4", sizes: "32x32", type: "image/png" },
      { url: "/logo.png?v=4", sizes: "16x16", type: "image/png" },
      { url: "/icon.png?v=4", type: "image/png" },
      { url: "/favicon.ico?v=4" },
    ],
    shortcut: "/logo.png?v=4",
    apple: "/logo.png?v=4",
  },
  keywords: [
    "TitanLabs.si",
    "custom software development",
    "web application engineering",
    "business automation",
    "AI solutions",
    "mobile app development",
    "Chrome extensions",
    "API and cloud development",
    "enterprise digital products",
  ],
  authors: [{ name: "TitanLabs.si" }],
  creator: "TitanLabs.si",
  publisher: "TitanLabs.si",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://titanlabs.si",
    siteName: "TitanLabs.si",
    title: "TitanLabs.si — Engineered Software & AI Solutions",
    description:
      "Clear thinking. Precise engineering. Real business outcomes. Custom digital products tailored to business workflows.",
  },
  twitter: {
    card: "summary_large_image",
    title: "TitanLabs.si | Engineered Software & AI Solutions",
    description: "Custom software, AI, automation, web, and mobile solutions for modern business operations.",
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
      <body className="min-h-full flex flex-col bg-[#FAFAF9] text-[#0A0A0C] selection:bg-amber-100 selection:text-[#0A0A0C]">
        {children}
      </body>
    </html>
  );
}
