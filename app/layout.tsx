import type { Metadata, Viewport } from "next";
import "./globals.css";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import JsonLd from "@/components/json-ld";

const siteUrl="https://whitesealabs.com";
export const viewport:Viewport={width:"device-width",initialScale:1,themeColor:"#FAFAF8"};
export const metadata:Metadata={
 metadataBase:new URL(siteUrl),
 title:{default:"WhiteSea Labs — AI, Software & Digital Transformation",template:"%s — WhiteSea Labs"},
 description:"WhiteSea Labs partners with ambitious businesses to build intelligent products, engineer custom software, and automate the work that moves business forward.",
 applicationName:"WhiteSea Labs",
 alternates:{canonical:"/"},
 icons:{icon:"/whitesea-favicon.png",shortcut:"/favicon.ico",apple:"/icon.png"},
 openGraph:{type:"website",locale:"en_US",url:siteUrl,siteName:"WhiteSea Labs",title:"WhiteSea Labs — Technology That Moves Business Forward",description:"AI engineering, software product development, automation, and digital transformation.",images:[{url:"/og-image.png",width:1200,height:630,alt:"WhiteSea Labs — Digital engineering for businesses"}]},
 twitter:{card:"summary_large_image",title:"WhiteSea Labs — Technology That Moves Business Forward",description:"AI engineering, software product development, automation, and digital transformation.",images:["/og-image.png"]},
 robots:{index:true,follow:true}
};
export default function RootLayout({children}:{children:React.ReactNode}){
 return <html lang="en"><body><JsonLd siteUrl={siteUrl}/><SiteHeader/><main>{children}</main><SiteFooter/></body></html>;
}
