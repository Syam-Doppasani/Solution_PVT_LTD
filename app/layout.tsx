import type { Metadata, Viewport } from "next";
import { Manrope, Inter } from "next/font/google";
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

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#0F2747",
};

export const metadata: Metadata = {
  title: "Solution PVT LTD | Custom Software & Digital Product Engineering",
  description:
    "We build digital solutions for businesses. From websites and mobile apps to AI, automation, browser tools, and custom business software, we engineer technology around your workflows.",
  keywords: [
    "custom software development",
    "web application engineering",
    "business automation",
    "AI solutions",
    "mobile app development",
    "Chrome extensions",
    "API and cloud development",
    "enterprise digital products",
  ],
  authors: [{ name: "Solution PVT LTD" }],
  creator: "Solution PVT LTD",
  publisher: "Solution PVT LTD",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://solutionpvtltd.com",
    siteName: "Solution PVT LTD",
    title: "Solution PVT LTD — We Build Digital Solutions for Businesses",
    description:
      "Clear thinking. Precise engineering. Real business outcomes. Custom digital products tailored to business workflows.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Solution PVT LTD | Digital Product Engineering",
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
      className={`${manrope.variable} ${inter.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-[#FAFAF9] text-[#111827] selection:bg-[#DBEAFE] selection:text-[#0F2747]">
        {children}
      </body>
    </html>
  );
}
