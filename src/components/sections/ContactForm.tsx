"use client";

import { useState } from "react";
import { Send, CheckCircle2 } from "lucide-react";

const serviceOptions = [
  "Handyman Repairs",
  "Interior Renovations",
  "Drywall & Painting",
  "Flooring & Trim",
  "Bathroom Upgrades",
  "Installations & Finishing",
  "Other / Not Sure",
];

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    details: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center text-center py-16 px-8 bg-[#f8fafc] border border-[#e2e8f0]">
        <div
          className="w-12 h-12 flex items-center justify-center mb-5"
          style={{ backgroundColor: "rgba(30,58,138,0.08)" }}
        >
          <CheckCircle2 className="w-6 h-6" style={{ color: "var(--brand-blue)" }} />
        </div>
        <h3 className="text-xl font-bold text-[#0f172a] mb-2 tracking-tight">
          Message Received
        </h3>
        <p className="text-sm text-muted-foreground leading-relaxed max-w-sm">
          Thanks for reaching out. We&apos;ll review your request and get back to you within one business day with a clear estimate.
        </p>
      </div>
    );
  }

  const inputClass =
    "w-full px-4 py-3 border border-[#e2e8f0] bg-white text-sm text-[#0f172a] placeholder:text-[#94a3b8] focus:outline-none focus:border-[#1e3a8a] focus:ring-2 focus:ring-[#1e3a8a]/10 transition-colors duration-200";

  const labelClass = "block text-xs font-bold text-[#475569] mb-1.5 tracking-widest uppercase";

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="name" className={labelClass}>
            Full Name <span style={{ color: "var(--brand-blue)" }}>*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            placeholder="Jane Smith"
            value={form.name}
            onChange={handleChange}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="email" className={labelClass}>
            Email <span style={{ color: "var(--brand-blue)" }}>*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            placeholder="jane@example.com"
            value={form.email}
            onChange={handleChange}
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="phone" className={labelClass}>
            Phone Number
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            placeholder="(416) 000-0000"
            value={form.phone}
            onChange={handleChange}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="service" className={labelClass}>
            Service Needed <span style={{ color: "var(--brand-blue)" }}>*</span>
          </label>
          <select
            id="service"
            name="service"
            required
            value={form.service}
            onChange={handleChange}
            className={`${inputClass} appearance-none`}
          >
            <option value="" disabled>
              Select a service...
            </option>
            {serviceOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="details" className={labelClass}>
          Project Details <span style={{ color: "var(--brand-blue)" }}>*</span>
        </label>
        <textarea
          id="details"
          name="details"
          required
          rows={5}
          placeholder="Describe your project — what needs to be done, approximate size or scope, and any other details that would help us understand your needs."
          value={form.details}
          onChange={handleChange}
          className={`${inputClass} resize-none`}
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 text-sm font-bold text-white transition-all duration-200 hover:opacity-90 active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed"
        style={{ backgroundColor: "var(--brand-blue)" }}
      >
        {loading ? (
          <>
            <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
            Sending...
          </>
        ) : (
          <>
            <Send className="w-4 h-4" />
            Send Message
          </>
        )}
      </button>
    </form>
  );
}
