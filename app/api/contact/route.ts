import { NextResponse } from "next/server";

const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;
const requests = new Map<string, { count: number; resetAt: number }>();

function text(value: unknown, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    // Honeypot: silently accept automated spam without sending it.
    if (text(body.websiteUrl, 300)) return NextResponse.json({ ok: true }, { status: 200 });

    const fullName = text(body.fullName, 120);
    const email = text(body.email, 254);
    const phone = text(body.phone, 40);
    const businessName = text(body.businessName, 160);
    const website = text(body.website, 300);
    const country = text(body.country, 100);
    const service = text(body.service, 160);
    const budget = text(body.budget, 80);
    const projectDescription = text(body.projectDescription, 5000);

    if (!fullName || !email || !service || projectDescription.length < 15) {
      return NextResponse.json({ error: "Please complete the required fields and add a little more detail about your project." }, { status: 400 });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    }

    const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
    const ip = forwarded || request.headers.get("x-real-ip") || "unknown";
    const now = Date.now();
    const entry = requests.get(ip);
    if (entry && entry.resetAt > now && entry.count >= MAX_REQUESTS) {
      return NextResponse.json({ error: "Too many enquiries from this connection. Please try again later or email us directly." }, { status: 429 });
    }
    if (!entry || entry.resetAt <= now) requests.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    else requests.set(ip, { count: entry.count + 1, resetAt: entry.resetAt });

    const apiKey = process.env.RESEND_API_KEY;
    const to = process.env.CONTACT_TO_EMAIL || "contact@whitesealabs.com";
    const from = process.env.CONTACT_FROM_EMAIL;
    if (!apiKey || !from) {
      return NextResponse.json({ error: "The enquiry service is not fully configured yet. Please email contact@whitesealabs.com directly." }, { status: 503 });
    }

    const lines = [
      "New WhiteSea Labs project enquiry",
      "",
      "Name: " + fullName,
      "Email: " + email,
      "Phone: " + (phone || "Not provided"),
      "Company: " + (businessName || "Not provided"),
      "Website: " + (website || "Not provided"),
      "Country: " + (country || "Not provided"),
      "Service: " + service,
      "Budget: " + (budget || "Not provided"),
      "",
      "Project details:",
      projectDescription,
    ];

    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: "Bearer " + apiKey, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: "New project enquiry — " + fullName,
        text: lines.join("\n"),
      }),
    });

    if (!response.ok) {
      return NextResponse.json({ error: "We couldn't deliver your enquiry right now. Please email contact@whitesealabs.com." }, { status: 502 });
    }
    return NextResponse.json({ ok: true }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Something went wrong. Please try again or email contact@whitesealabs.com." }, { status: 500 });
  }
}
