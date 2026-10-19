"use client";

import React, { useState } from "react";
import { Check, ArrowRight, CheckCircle2, Sparkles, PartyPopper } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { addSubmission } from "@/lib/crm-store";

const Bookademo4 = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    role: "",
    businessName: "",
    service: "",
    source: "LinkedIn",
    customSource: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.email || !formData.service) return;

    addSubmission({
      fullName: formData.fullName,
      email: formData.email,
      phone: formData.phone,
      businessName: formData.businessName,
      service: formData.service,
      source: formData.source === "Other" ? (formData.customSource || "Other") : formData.source,
    });

    setSubmitted(true);
  };

  return (
    <section className="relative py-12 sm:py-16 md:py-20 bg-[#FAFAF9] text-[#0A0A0C] overflow-hidden">
      {/* Background Ambient Studio Glow */}
      <div
        className="absolute top-[5%] left-[-10%] w-[550px] h-[550px] rounded-full bg-gradient-to-tr from-amber-100/30 via-orange-50/15 to-transparent blur-[140px] pointer-events-none z-0"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-[5%] right-[-10%] w-[550px] h-[550px] rounded-full bg-gradient-to-tl from-sky-100/20 via-indigo-50/10 to-transparent blur-[140px] pointer-events-none z-0"
        aria-hidden="true"
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <h1 className="w-full text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl font-brand text-[#0A0A0C]">
            Schedule an Architecture Discovery Call
          </h1>
          <p className="mt-3.5 text-base sm:text-lg text-neutral-600 font-ui font-normal max-w-xl mx-auto">
            Schedule a 30-minute consultation with a senior software architect to map your product roadmap and workflow automation opportunities.
          </p>
        </div>

        <div className="grid gap-8 lg:gap-12 lg:grid-cols-2 rounded-3xl bg-white/[0.65] backdrop-blur-2xl border border-white/90 shadow-[inset_0_1.5px_2px_rgba(255,255,255,1),0_20px_50px_-10px_rgba(0,0,0,0.06)] overflow-hidden">
          {/* Left Column: Key Benefits & Image Asset */}
          <div className="space-y-8 p-6 sm:p-10 xl:p-14 flex flex-col justify-between">
            <div>
              <p className="w-full text-base font-semibold text-neutral-800 font-ui mb-6">
                Discover how WhiteSea Labs helps you build faster, scale seamlessly, and launch production-ready systems:
              </p>

              <div className="space-y-4">
                <div className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-white/60 transition-colors">
                  <div className="w-6 h-6 rounded-full bg-amber-100 text-amber-800 flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <p className="text-sm text-neutral-700 font-ui">
                    Schedule a consultation with a <span className="font-bold text-neutral-900">senior software architect</span>
                  </p>
                </div>

                <div className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-white/60 transition-colors">
                  <div className="w-6 h-6 rounded-full bg-amber-100 text-amber-800 flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <p className="text-sm text-neutral-700 font-ui">
                    Map out your technical workflows and <span className="font-bold text-neutral-900">automation opportunities</span>
                  </p>
                </div>

                <div className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-white/60 transition-colors">
                  <div className="w-6 h-6 rounded-full bg-amber-100 text-amber-800 flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <p className="text-sm text-neutral-700 font-ui">
                    Receive 100% IP & source code ownership from day one
                  </p>
                </div>

                <div className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-white/60 transition-colors">
                  <div className="w-6 h-6 rounded-full bg-amber-100 text-amber-800 flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <p className="text-sm text-neutral-700 font-ui">
                    Explore high-throughput cloud & AI architecture blueprints
                  </p>
                </div>

                <div className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-white/60 transition-colors">
                  <div className="w-6 h-6 rounded-full bg-amber-100 text-amber-800 flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <p className="text-sm text-neutral-700 font-ui">
                    Collaborate in real-time with weekly clickable staging builds
                  </p>
                </div>

                <div className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-white/60 transition-colors">
                  <div className="w-6 h-6 rounded-full bg-amber-100 text-amber-800 flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <p className="text-sm text-neutral-700 font-ui">
                    Fixed milestone scoping with zero surprise cost overruns
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 space-y-4">
              <h3 className="text-xl font-bold font-brand text-[#0A0A0C]">
                Get your engineering roadmap today!
              </h3>
              <div className="relative rounded-2xl border border-white/80 overflow-hidden shadow-sm bg-neutral-950/5 p-2">
                <img
                  src="/og-image.jpg"
                  alt="WhiteSea Labs Software Architecture & AI Engineering Preview"
                  className="h-48 sm:h-56 w-full object-cover rounded-xl border border-white/60 shadow-xs"
                />
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Booking Form / Celebration State */}
          <div className="relative bg-white/70 border-t lg:border-t-0 lg:border-l border-neutral-200/80 p-6 sm:p-10 xl:p-14 flex flex-col justify-center">
            {submitted ? (
              <div className="py-12 px-4 text-center flex flex-col items-center justify-center space-y-5">
                {/* Celebration Icon with Animated Pulse */}
                <div className="relative">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-amber-400 via-amber-300 to-orange-400 text-white flex items-center justify-center shadow-lg animate-bounce">
                    <PartyPopper className="w-10 h-10" />
                  </div>
                  <div className="absolute -top-1 -right-1 w-7 h-7 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-sm">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-semibold tracking-wide uppercase">
                    <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Submission Received</span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-bold font-brand text-[#0A0A0C]">
                    🎉 Form Submitted Successfully!
                  </h3>
                </div>

                <p className="text-sm sm:text-base text-neutral-600 max-w-md font-ui leading-relaxed">
                  Thank you, <span className="font-semibold text-neutral-900">{formData.fullName}</span>! Your request for <span className="font-semibold text-neutral-900">{formData.service}</span> has been received. Our team will contact you shortly at <span className="font-semibold text-neutral-900">{formData.email}</span> to confirm your discovery call.
                </p>

                <div className="pt-4">
                  <Button
                    onClick={() => setSubmitted(false)}
                    className="px-7 py-3 text-xs font-semibold uppercase tracking-wider"
                  >
                    Submit Another Request
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid gap-4">
                  <div>
                    <Label htmlFor="fullName">Full name *</Label>
                    <Input
                      id="fullName"
                      type="text"
                      placeholder="Alex Morgan"
                      value={formData.fullName}
                      onChange={(e) =>
                        setFormData({ ...formData, fullName: e.target.value })
                      }
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="email">Email *</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="alex@example.com"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="phone">Phone Number *</Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="+1 (555) 000-0000"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="businessName">Company / Business name *</Label>
                    <Input
                      id="businessName"
                      type="text"
                      placeholder="Acme Business Corp"
                      value={formData.businessName}
                      onChange={(e) =>
                        setFormData({ ...formData, businessName: e.target.value })
                      }
                      required
                    />
                  </div>

                  {/* Dropdown: Which service do you want? */}
                  <div>
                    <Label htmlFor="service">Which service do you want? *</Label>
                    <select
                      id="service"
                      value={formData.service}
                      onChange={(e) =>
                        setFormData({ ...formData, service: e.target.value })
                      }
                      className="flex h-11 w-full rounded-xl border border-neutral-300/80 bg-white/90 px-3.5 py-2 text-sm text-[#0A0A0C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black cursor-pointer shadow-2xs font-ui"
                      required
                    >
                      <option value="" disabled>Select a service...</option>
                      <option value="Web Application Development">Web Application Development</option>
                      <option value="Mobile App Engineering (iOS & Android)">Mobile App Engineering (iOS & Android)</option>
                      <option value="AI & Workflow Automation">AI & Workflow Automation</option>
                      <option value="Custom SaaS & Cloud Infrastructure">Custom SaaS & Cloud Infrastructure</option>
                      <option value="UI/UX & Product Design">UI/UX & Product Design</option>
                      <option value="Cybersecurity & Technical Audit">Cybersecurity & Technical Audit</option>
                      <option value="Other Custom Solution">Other Custom Solution</option>
                    </select>
                  </div>

                  {/* Dropdown: Where did you hear about us? */}
                  <div>
                    <Label htmlFor="source">Where did you hear about us? *</Label>
                    <select
                      id="source"
                      value={formData.source}
                      onChange={(e) =>
                        setFormData({ ...formData, source: e.target.value })
                      }
                      className="flex h-11 w-full rounded-xl border border-neutral-300/80 bg-white/90 px-3.5 py-2 text-sm text-[#0A0A0C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black cursor-pointer shadow-2xs font-ui"
                      required
                    >
                      <option value="LinkedIn">LinkedIn</option>
                      <option value="Google Search">Google Search</option>
                      <option value="Instagram">Instagram</option>
                      <option value="Friend / Referral">Friend / Referral</option>
                      <option value="Twitter / X">Twitter / X</option>
                      <option value="Other">Other (Specify manually)</option>
                    </select>
                  </div>

                  {/* Manual entry if Other is selected */}
                  {formData.source === "Other" && (
                    <div className="mt-1">
                      <Label htmlFor="customSource">Please specify where you heard about us *</Label>
                      <Input
                        id="customSource"
                        type="text"
                        placeholder="e.g. YouTube, Tech Blog, Podcast"
                        value={formData.customSource}
                        onChange={(e) =>
                          setFormData({ ...formData, customSource: e.target.value })
                        }
                        required
                      />
                    </div>
                  )}
                </div>

                <div>
                  <p className="text-neutral-500 text-xs font-ui leading-relaxed">
                    By submitting this form, I agree that WhiteSea Labs will handle my contact details to schedule an engineering discovery call. Your information is protected under our zero-data sharing policy.
                  </p>
                </div>

                <Button type="submit" className="w-full group text-base py-3.5 font-semibold">
                  <span>Confirm Discovery Call</span>
                  <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export { Bookademo4 };
export default Bookademo4;
