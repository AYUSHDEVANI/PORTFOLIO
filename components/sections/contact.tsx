"use client";

import { useState, FormEvent } from "react";
import emailjs from "@emailjs/browser";
import { showToast } from "@/components/ui/toast";
import { SITE_CONFIG } from "@/constants/site";

const EMAILJS_SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID ?? "";
const EMAILJS_TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID ?? "";
const EMAILJS_PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY ?? "";

export function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) {
      showToast("error", "Validation Error", "Please fill in all fields.");
      return;
    }

    if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY) {
      showToast(
        "error",
        "Email service not configured",
        "Add NEXT_PUBLIC_EMAILJS_* variables to .env.local to enable submissions."
      );
      return;
    }

    setIsSubmitting(true);
    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: name,
          reply_to: email,
          message,
          to_email: SITE_CONFIG.email,
        },
        { publicKey: EMAILJS_PUBLIC_KEY }
      );
      showToast("success", "Transmission Received", "Thank you! I will get back to you shortly.");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      showToast("error", "Transmission Failed", "Please try again in a moment.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="py-section-gap relative overflow-hidden bg-primary" id="contact">
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-surface to-transparent" />
      <div className="max-w-container-max mx-auto px-margin-page relative pt-48 pb-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-24 items-center">
          <div className="lg:col-span-6">
            <h2 className="font-display-lg text-white text-[12vw] lg:text-[7vw] leading-[0.8] tracking-tighter mb-16">
              Ready to<br />
              <span className="text-secondary italic">Collaborate?</span>
            </h2>
            <div className="flex flex-col md:flex-row gap-16">
              <div className="space-y-4">
                <p className="text-white/30 font-label-caps text-[9px] tracking-[0.4em]">LOCATION</p>
                <p className="text-white text-2xl font-bold">{SITE_CONFIG.location}</p>
              </div>
              <div className="space-y-4">
                <p className="text-white/30 font-label-caps text-[9px] tracking-[0.4em]">COORDINATES</p>
                <a
                  className="text-secondary text-2xl font-bold hover:text-white transition-colors"
                  href={`mailto:${SITE_CONFIG.email}`}
                  suppressHydrationWarning
                >
                  {SITE_CONFIG.email}
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="bg-white rounded-[40px] p-16 shadow-2xl relative overflow-hidden">
              {/* Subtle form texture */}
              <div className="absolute inset-0 opacity-[0.03] pointer-events-none grid-pattern" />
              <form onSubmit={handleSubmit} className="space-y-10 relative z-10" suppressHydrationWarning>
                <div className="space-y-2 group">
                  <label className="text-[9px] font-label-caps tracking-[0.3em] text-secondary font-bold">
                    IDENTIFICATION
                  </label>
                  <input
                    className="w-full bg-transparent border-0 border-b border-black/10 focus:border-secondary focus:ring-0 transition-all py-4 text-xl placeholder:text-black/20 outline-none text-black"
                    placeholder="Your name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    suppressHydrationWarning
                  />
                </div>
                <div className="space-y-2 group">
                  <label className="text-[9px] font-label-caps tracking-[0.3em] text-secondary font-bold">
                    ADDRESS
                  </label>
                  <input
                    className="w-full bg-transparent border-0 border-b border-black/10 focus:border-secondary focus:ring-0 transition-all py-4 text-xl placeholder:text-black/20 outline-none text-black"
                    placeholder="email@company.com"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    suppressHydrationWarning
                  />
                </div>
                <div className="space-y-2 group">
                  <label className="text-[9px] font-label-caps tracking-[0.3em] text-secondary font-bold">
                    MISSION BRIEF
                  </label>
                  <textarea
                    className="w-full bg-transparent border-0 border-b border-black/10 focus:border-secondary focus:ring-0 transition-all py-4 text-xl placeholder:text-black/20 resize-none outline-none text-black"
                    placeholder="How can we advance the stack?"
                    rows={2}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    suppressHydrationWarning
                  />
                </div>
                <button
                  className="w-full py-8 bg-primary text-white rounded-2xl font-label-caps tracking-[0.3em] text-xs hover:bg-secondary transition-all shadow-xl hover:-translate-y-1 cursor-pointer disabled:opacity-60 disabled:pointer-events-none"
                  type="submit"
                  disabled={isSubmitting}
                  suppressHydrationWarning
                >
                  {isSubmitting ? "TRANSMITTING..." : "INITIATE PROTOCOL"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
