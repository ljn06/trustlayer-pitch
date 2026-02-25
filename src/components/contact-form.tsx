"use client";

import { useState, FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const inputBaseClass =
  "w-full rounded-full border-4 border-[#FF3AF2] bg-[#2D1B4E]/50 backdrop-blur-sm px-6 py-4 text-lg font-bold text-white placeholder:text-white/40 transition-all duration-300 focus:border-[#00F5D4] focus:bg-[#2D1B4E] focus:shadow-[0_0_20px_rgba(0,245,212,0.5)] focus:ring-4 focus:ring-[#00F5D4]/30 focus:ring-offset-2 focus:ring-offset-[#FF3AF2] focus:outline-none";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="text-center space-y-4 py-12">
        <p className="font-heading text-4xl font-black uppercase text-shadow-triple gradient-text">
          Message Sent!
        </p>
        <p className="text-xl text-white/80">
          We&apos;ll get back to you shortly.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block font-heading text-sm font-bold uppercase tracking-widest text-[#FF3AF2] mb-2 rotate-1">
            Name
          </label>
          <input
            type="text"
            required
            placeholder="Your name"
            className={inputBaseClass}
          />
        </div>
        <div>
          <label className="block font-heading text-sm font-bold uppercase tracking-widest text-[#00F5D4] mb-2 -rotate-1">
            Email
          </label>
          <input
            type="email"
            required
            placeholder="you@company.com"
            className={inputBaseClass}
          />
        </div>
      </div>
      <div>
        <label className="block font-heading text-sm font-bold uppercase tracking-widest text-[#FFE600] mb-2 rotate-1">
          Company
        </label>
        <input
          type="text"
          placeholder="Your company (optional)"
          className={inputBaseClass}
        />
      </div>
      <div>
        <label className="block font-heading text-sm font-bold uppercase tracking-widest text-[#FF6B35] mb-2 -rotate-1">
          Message
        </label>
        <textarea
          required
          rows={4}
          placeholder="Tell us about your platform..."
          className={cn(inputBaseClass, "rounded-2xl")}
        />
      </div>
      <div className="text-center pt-4">
        <Button type="submit" size="lg">
          Book a Demo
        </Button>
      </div>
    </form>
  );
}
