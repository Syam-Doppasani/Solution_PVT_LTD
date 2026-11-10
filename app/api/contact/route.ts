import {NextResponse} from "next/server";
export const runtime="nodejs";
const WINDOW_MS=10*60*1000;const MAX_REQUESTS=5;const requests=new Map<string,{count:number;resetAt:number}>();
function clean(value:unknown,max:number){return typeof value==="string"?value.trim().slice(0,max):"";}
function fail(error:string,status:number){return NextResponse.json({error},{status});}
export async function POST(request:Request){
 try{
  const body=await request.json();
  if(clean(body.websiteUrl,300))return NextResponse.json({ok:true},{status:200});
  const fullName=clean(body.fullName,120);const email=clean(body.email,254).toLowerCase();const phone=clean(body.phone,40);const company=clean(body.company,160);const website=clean(body.website,300);const country=clean(body.country,100);const service=clean(body.service,120);const budget=clean(body.budget,80);const message=clean(body.message,5000);const source=clean(body.source,120)||"website";const referrer=clean(body.referrer,500);const consent=body.consent===true;
  if(!fullName||!email||!service||message.length<20||!consent)return fail("Please complete all required fields and accept the enquiry consent.",400);
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))return fail("Please enter a valid email address.",400);
  if(website&&!/^https?:\/\/.{3,}$/i.test(website))return fail("Please enter a valid website URL including https://.",400);
  const forwarded=request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();const ip=forwarded||request.headers.get("x-real-ip")||"unknown";const now=Date.now();const prior=requests.get(ip);
  if(prior&&prior.resetAt>now&&prior.count>=MAX_REQUESTS)return fail("Too many enquiries from this connection. Please try again later or email us directly.",429);
  if(!prior||prior.resetAt<=now)requests.set(ip,{count:1,resetAt:now+WINDOW_MS});else requests.set(ip,{count:prior.count+1,resetAt:prior.resetAt});
  const supabaseUrl=process.env.SUPABASE_URL;const serviceKey=process.env.SUPABASE_SERVICE_ROLE_KEY;
  if(!supabaseUrl||!serviceKey)return fail("The enquiry database is not configured yet. Please email contact@whitesealabs.com directly.",503);
  const cutoff=new Date(now-15*60*1000).toISOString();const duplicateUrl=new URL("/rest/v1/project_enquiries",supabaseUrl);
  duplicateUrl.searchParams.set("select","id");duplicateUrl.searchParams.set("email","eq."+email);duplicateUrl.searchParams.set("message","eq."+message);duplicateUrl.searchParams.set("created_at","gte."+cutoff);duplicateUrl.searchParams.set("limit","1");
  const headers={apikey:serviceKey,Authorization:"Bearer "+serviceKey,"Content-Type":"application/json"};
  const duplicate=await fetch(duplicateUrl,{headers,cache:"no-store"});if(!duplicate.ok)return fail("We couldn't verify your enquiry. Please try again shortly.",502);
  const duplicates=await duplicate.json();if(Array.isArray(duplicates)&&duplicates.length)return fail("We’ve already received this enquiry. Our team will review it shortly.",409);
  const insert=await fetch(new URL("/rest/v1/project_enquiries",supabaseUrl),{method:"POST",headers:{...headers,Prefer:"return=representation"},body:JSON.stringify({full_name:fullName,email,phone:phone||null,company:company||null,website:website||null,country:country||null,service,budget:budget||null,message,source,referrer:referrer||null,consent,ip_address:ip==="unknown"?null:ip,user_agent:clean(request.headers.get("user-agent"),500)||null}),cache:"no-store"});
  if(!insert.ok)return fail("We couldn't save your enquiry right now. Please try again or email contact@whitesealabs.com.",502);
  const saved=await insert.json();const leadId=Array.isArray(saved)?saved[0]?.id:null;
  const resendKey=process.env.RESEND_API_KEY;const from=process.env.CONTACT_FROM_EMAIL;const to=process.env.CONTACT_TO_EMAIL||"contact@whitesealabs.com";let emailSent=false;
  if(resendKey&&from){
   const lines=["New WhiteSea Labs project enquiry","","Lead ID: "+(leadId||"saved"),"Name: "+fullName,"Email: "+email,"Phone: "+(phone||"Not provided"),"Company: "+(company||"Not provided"),"Website: "+(website||"Not provided"),"Country: "+(country||"Not provided"),"Service: "+service,"Budget: "+(budget||"Not provided"),"Source: "+source,"Referrer: "+(referrer||"Not provided"),"","Project details:",message];
   const mail=await fetch("https://api.resend.com/emails",{method:"POST",headers:{Authorization:"Bearer "+resendKey,"Content-Type":"application/json"},body:JSON.stringify({from,to:[to],reply_to:email,subject:"New project enquiry — "+fullName,text:lines.join("\n")}),cache:"no-store"});emailSent=mail.ok;
  }
  return NextResponse.json({ok:true,leadId,emailSent},{status:201});
 }catch{return fail("Something went wrong. Please try again or email contact@whitesealabs.com.",500);}
}
