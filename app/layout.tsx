import type { Metadata, Viewport } from "next";
import { Manrope, Inter } from "next/font/google";
import "./globals.css";
import JsonLd from "@/components/JsonLd";
import WhatsAppButton from "@/components/WhatsAppButton";

const manrope=Manrope({subsets:["latin"],variable:"--font-manrope",weight:["400","500","600","700"],display:"swap"});
const inter=Inter({subsets:["latin"],variable:"--font-inter",weight:["400","500","600","700"],display:"swap"});
const siteUrl=process.env.NEXT_PUBLIC_SITE_URL||"https://whitesealabs.com";
export const viewport:Viewport={width:"device-width",initialScale:1,maximumScale:5,themeColor:"#f7f7f4"};
export const metadata:Metadata={metadataBase:new URL(siteUrl),title:{default:"WhiteSea Labs | Digital Engineering for Businesses",template:"%s | WhiteSea Labs"},description:"We design and build digital products, intelligent systems and business software that make work simpler and help good businesses move forward.",applicationName:"WhiteSea Labs",alternates:{canonical:"/"},icons:{icon:[{url:"/favicon.ico",sizes:"any"},{url:"/icon.png",sizes:"512x512"}],apple:"/icon.png"},keywords:["WhiteSea Labs","software engineering","AI automation","web applications","business software"],authors:[{name:"WhiteSea Labs",url:siteUrl}],creator:"WhiteSea Labs",publisher:"WhiteSea Labs",robots:{index:true,follow:true},openGraph:{type:"website",locale:"en_US",url:siteUrl,siteName:"WhiteSea Labs",title:"WhiteSea Labs — Digital Engineering for Businesses",description:"Thoughtful technology. Meaningful progress.",images:[{url:"/opengraph-image.png",width:1200,height:630,alt:"WhiteSea Labs"}]},twitter:{card:"summary_large_image",title:"WhiteSea Labs",description:"Digital engineering for businesses.",images:["/opengraph-image.png"]}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en" className={`${manrope.variable} ${inter.variable}`}><head><JsonLd siteUrl={siteUrl}/></head><body className="min-h-screen flex flex-col">{children}<WhatsAppButton/></body></html>}