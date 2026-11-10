"use client";
import {useEffect,useState,type FormEvent} from "react";
import {ArrowUpRight,CheckCircle2,AlertCircle} from "lucide-react";
type Values={fullName:string;email:string;phone:string;company:string;website:string;country:string;service:string;budget:string;message:string;source:string;referrer:string;websiteUrl:string;consent:boolean};
const empty:Values={fullName:"",email:"",phone:"",company:"",website:"",country:"",service:"",budget:"",message:"",source:"website",referrer:"",websiteUrl:"",consent:false};
export default function ContactForm(){
 const [values,setValues]=useState<Values>(empty);const [status,setStatus]=useState<"idle"|"sending"|"success"|"error">("idle");const [error,setError]=useState("");
 useEffect(()=>{const params=new URLSearchParams(window.location.search);setValues(v=>({...v,source:params.get("utm_source")||"website",referrer:document.referrer||""}));},[]);
 function update<K extends keyof Values>(key:K,value:Values[K]){setValues(current=>({...current,[key]:value}));}
 async function submit(event:FormEvent<HTMLFormElement>){
  event.preventDefault();if(status==="sending")return;setStatus("sending");setError("");
  try{const response=await fetch("/api/contact",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(values)});const result=await response.json().catch(()=>({}));if(!response.ok)throw new Error(result.error||"We couldn't send your enquiry. Please try again.");setStatus("success");setValues(empty);}
  catch(e){setStatus("error");setError(e instanceof Error?e.message:"Something went wrong. Please email contact@whitesealabs.com.");}
 }
 if(status==="success")return <div className="border border-[var(--line)] bg-white p-8 sm:p-10"><span className="grid h-12 w-12 place-items-center bg-[var(--blue-soft)] text-[var(--blue)]"><CheckCircle2 size={23}/></span><p className="kicker mt-7">Message received</p><h2 className="display mt-4 text-4xl">Thank you. We’ll take it from here.</h2><p className="copy mt-4 text-sm">Your project enquiry has been saved. The WhiteSea Labs team can now review the details and follow up.</p><button className="button button-light mt-8" type="button" onClick={()=>setStatus("idle")}>Send another enquiry</button></div>;
 return <form onSubmit={submit} className="border border-[var(--line)] bg-white p-6 sm:p-9">
  <div className="mb-8"><p className="kicker">Project enquiry</p><h2 className="mt-4 text-2xl font-semibold tracking-[-.05em] sm:text-3xl">A little context is a good place to start.</h2><p className="copy mt-2 text-xs">Tell us a little about your business and what you want to make possible.</p></div>
  <div className="grid gap-5 sm:grid-cols-2">
   <div><label className="field-label" htmlFor="fullName">Your name *</label><input id="fullName" className="field" required maxLength={120} autoComplete="name" placeholder="Full name" value={values.fullName} onChange={e=>update("fullName",e.target.value)}/></div>
   <div><label className="field-label" htmlFor="email">Work email *</label><input id="email" className="field" type="email" required maxLength={254} autoComplete="email" placeholder="you@company.com" value={values.email} onChange={e=>update("email",e.target.value)}/></div>
   <div><label className="field-label" htmlFor="company">Company / organization</label><input id="company" className="field" maxLength={160} autoComplete="organization" placeholder="Company name" value={values.company} onChange={e=>update("company",e.target.value)}/></div>
   <div><label className="field-label" htmlFor="phone">Phone number</label><input id="phone" className="field" type="tel" maxLength={40} autoComplete="tel" placeholder="Optional" value={values.phone} onChange={e=>update("phone",e.target.value)}/></div>
   <div><label className="field-label" htmlFor="website">Website</label><input id="website" className="field" type="url" maxLength={300} placeholder="https://" value={values.website} onChange={e=>update("website",e.target.value)}/></div>
   <div><label className="field-label" htmlFor="country">Country</label><input id="country" className="field" maxLength={100} autoComplete="country-name" placeholder="Where are you based?" value={values.country} onChange={e=>update("country",e.target.value)}/></div>
   <div><label className="field-label" htmlFor="service">What can we help with? *</label><select id="service" className="field" required value={values.service} onChange={e=>update("service",e.target.value)}><option value="">Choose a capability</option>{["AI engineering","Software & product engineering","Automation & AI agents","Digital transformation & R&D","Multiple services","Not sure yet"].map(x=><option key={x}>{x}</option>)}</select></div>
   <div><label className="field-label" htmlFor="budget">Estimated budget</label><select id="budget" className="field" value={values.budget} onChange={e=>update("budget",e.target.value)}><option value="">Not decided</option>{["Under $1,000","$1,000–$5,000","$5,000–$10,000","$10,000–$25,000","$25,000+","Prefer to discuss"].map(x=><option key={x}>{x}</option>)}</select></div>
  </div>
  <div className="mt-5"><label className="field-label" htmlFor="message">What are you looking to build or improve? *</label><textarea id="message" className="field min-h-[145px] resize-y" required minLength={20} maxLength={5000} placeholder="A little about the challenge, the outcome you have in mind, and any context that might help…" value={values.message} onChange={e=>update("message",e.target.value)}/></div>
  <div className="hidden" aria-hidden="true"><label htmlFor="websiteUrl">Leave this field empty</label><input id="websiteUrl" tabIndex={-1} autoComplete="off" value={values.websiteUrl} onChange={e=>update("websiteUrl",e.target.value)}/></div>
  <label className="mt-5 flex items-start gap-3 text-[11px] leading-5 text-[#777c81]"><input type="checkbox" className="mt-1 accent-[#376BCE]" checked={values.consent} required onChange={e=>update("consent",e.target.checked)}/><span>I agree that WhiteSea Labs may use these details to respond to my enquiry. *</span></label>
  {status==="error"&&<div role="alert" className="mt-5 flex gap-2 border border-red-200 bg-red-50 p-3 text-xs text-red-700"><AlertCircle size={16}/>{error}</div>}
  <button type="submit" disabled={status==="sending"} className="button button-dark mt-7 w-full disabled:cursor-not-allowed disabled:opacity-60">{status==="sending"?"Sending enquiry…":"Send project enquiry"} <ArrowUpRight size={15}/></button>
  <p className="mt-4 text-center text-[10px] text-[#92969a]">Prefer email? <a className="font-bold text-[#2858B5]" href="mailto:contact@whitesealabs.com">contact@whitesealabs.com</a></p>
 </form>;
}
