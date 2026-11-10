import Link from "next/link";
import {ArrowLeft} from "lucide-react";
export default function NotFound(){
 return <section className="section"><div className="container"><p className="kicker">404 / Not found</p><h1 className="display mt-7 text-6xl sm:text-8xl">A wrong turn.</h1><p className="copy mt-6">The page you’re looking for may have moved.</p><Link href="/" className="button button-dark mt-8"><ArrowLeft size={15}/> Back to home</Link></div></section>;
}
