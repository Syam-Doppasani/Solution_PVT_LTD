"use client";

import React, { useState } from "react";
import { Check, ArrowRight, CheckCircle2, Calendar, Clock, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const Bookademo4 = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    role: "",
    studio: "",
    source: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.email) return;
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
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-neutral-200/90 shadow-xs text-neutral-800 text-[11.5px] font-semibold tracking-wider uppercase mb-4">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
            </span>
            <span>ENGINEERING DISCOVERY CALL</span>
          </div>

          <h2 className="w-full text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl font-brand text-[#0A0A0C]">
            Book A Call
          </h2>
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
                  src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80"
                  alt="Software Architecture Dashboard"
                  className="h-48 sm:h-56 w-full object-cover rounded-xl border border-white/60"
                />
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Booking Form */}
          <div className="relative bg-white/70 border-t lg:border-t-0 lg:border-l border-neutral-200/80 p-6 sm:p-10 xl:p-14 flex flex-col justify-center">
            {submitted ? (
              <div className="py-12 px-4 text-center flex flex-col items-center justify-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mb-2 shadow-sm animate-bounce">
                  <CheckCircle2 className="w-9 h-9" />
                </div>
                <h3 className="text-2xl font-bold font-brand text-[#0A0A0C]">
                  Discovery Call Booked!
                </h3>
                <p className="text-sm text-neutral-600 max-w-md font-ui leading-relaxed">
                  Thank you, <span className="font-semibold text-neutral-900">{formData.fullName}</span>. Our senior software architect will reach out to <span className="font-semibold text-neutral-900">{formData.email}</span> within 2 hours to confirm your calendar slot.
                </p>
                <div className="pt-4">
                  <Button
                    onClick={() => setSubmitted(false)}
                    className="px-6 py-2.5 text-xs font-semibold uppercase tracking-wider"
                  >
                    Book Another Call
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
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
                    <Label htmlFor="email">Work Email *</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="alex@company.com"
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
                    <Label htmlFor="role">Role *</Label>
                    <Input
                      id="role"
                      type="text"
                      placeholder="CTO / VP of Product / Director"
                      value={formData.role}
                      onChange={(e) =>
                        setFormData({ ...formData, role: e.target.value })
                      }
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="studio">Company / Studio *</Label>
                    <Input
                      id="studio"
                      type="text"
                      placeholder="Acme Innovations"
                      value={formData.studio}
                      onChange={(e) =>
                        setFormData({ ...formData, studio: e.target.value })
                      }
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="source">How did you hear about us? *</Label>
                    <Input
                      id="source"
                      type="text"
                      placeholder="LinkedIn, Referral, Search, Twitter"
                      value={formData.source}
                      onChange={(e) =>
                        setFormData({ ...formData, source: e.target.value })
                      }
                      required
                    />
                  </div>
                </div>

                <div>
                  <p className="text-neutral-500 text-xs font-ui leading-relaxed">
                    By submitting this form, I agree that WhiteSea Labs will handle my contact details to schedule an engineering discovery call and share technical Insights. Your information is protected under our zero-data sharing policy.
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
