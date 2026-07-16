"use client";

import React, { useState } from "react";
import { siteConfig } from "../../content/site";
import Section from "./Section";
import { Capsomere } from "./HpvCapsid";

export default function ContactBlock() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        throw new Error("Failed to send message. Please try again later.");
      }

      setStatus("success");
      setForm({ name: "", email: "", message: "" });
    } catch (err: any) {
      setStatus("error");
      setErrorMessage(err.message || "An unexpected error occurred.");
    }
  };

  return (
    <Section tone="paper" id="contact" className="py-20 md:py-24">
      <div className="page-grid gap-y-12">
        {/* Left Column: Form Block (cols 1-7) */}
        <div className="col-span-12 md:col-span-7">
          <h2 className="section-title">Contact</h2>
          <p className="text-base text-ink mb-8 max-w-xl leading-relaxed">
            For enquiries regarding vaccination camps, athlete nominations, compliance audits, or trust operations, please write to us. Our administrative team will review and respond.
          </p>

          <form onSubmit={handleSubmit} className="contact-form space-y-6">
            <div className="form-field">
              <label htmlFor="contact-name">Full name</label>
              <input
                type="text"
                id="contact-name"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                disabled={status === "submitting"}
                placeholder="Manisha Sawarkar"
                className="w-full"
              />
            </div>

            <div className="form-field">
              <label htmlFor="contact-email">Email address</label>
              <input
                type="email"
                id="contact-email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                disabled={status === "submitting"}
                placeholder="name@domain.com"
                className="w-full"
              />
            </div>

            <div className="form-field">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                name="message"
                value={form.message}
                onChange={handleChange}
                required
                disabled={status === "submitting"}
                placeholder="How can we collaborate or assist you?"
                className="w-full min-h-[120px]"
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={status === "submitting"}
                className="btn-primary w-full sm:w-auto"
              >
                {status === "submitting" ? "Sending..." : "Send message →"}
              </button>
            </div>

            {status === "success" && (
              <p className="text-sm text-teal font-medium mt-2">
                Thank you. Your message has been received and we will respond shortly.
              </p>
            )}

            {status === "error" && (
              <p className="text-sm text-rose font-medium mt-2">
                {errorMessage}
              </p>
            )}
          </form>
        </div>

        {/* Right Column: Contact Details Card (cols 9-12) */}
        <div className="col-span-12 md:col-start-9 md:col-span-4 flex flex-col justify-start">
          <div className="bg-paper-rose border border-rule p-8 rounded-[2px] relative overflow-hidden flex flex-col gap-6">
            {/* Faint background capsomere watermark inside the card */}
            <div 
              className="absolute right-[-40px] bottom-[-40px] w-36 h-36 opacity-[0.03] select-none pointer-events-none text-rose"
              aria-hidden="true"
            >
              <Capsomere size="100%" />
            </div>

            <div>
              <h4 className="font-mono text-xs uppercase tracking-widest text-rose mb-2 font-semibold">
                Direct Inquiry
              </h4>
              <a 
                href={`mailto:${siteConfig.contact.email}`} 
                className="text-wine font-serif italic text-lg hover:text-rose transition-colors duration-200 block"
              >
                {siteConfig.contact.email}
              </a>
            </div>

            <div className="border-t border-rule pt-6">
              <h4 className="font-mono text-xs uppercase tracking-widest text-rose mb-2 font-semibold">
                Registered Address
              </h4>
              <p className="text-xs text-ink/80 leading-relaxed font-mono">
                {siteConfig.contact.address}
              </p>
            </div>

            <div className="border-t border-rule pt-6">
              <h4 className="font-mono text-xs uppercase tracking-widest text-rose mb-2 font-semibold">
                Compliance Note
              </h4>
              <p className="text-[10px] text-ink/60 leading-relaxed font-mono">
                Registered in Maharashtra, India. Audited financial statements and camp logbooks are available to donors upon direct request.
              </p>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
