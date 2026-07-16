"use client";

import React, { useState } from "react";

export default function BankRequestForm() {
  const [form, setForm] = useState({ name: "", email: "" });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    try {
      // Send details request to contact API
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          message: "Requesting Direct Bank Transfer (NEFT/RTGS/IMPS) credentials and registration certificates.",
        }),
      });

      if (!res.ok) {
        throw new Error("Failed to process request. Please try again later.");
      }

      setStatus("success");
    } catch (err: any) {
      setStatus("error");
      setErrorMessage(err.message || "An unexpected error occurred.");
    }
  };

  if (status === "success") {
    return (
      <div className="bg-paper border border-rule p-8 rounded-[2px] text-center my-6">
        <span className="text-3xl block mb-3 text-teal">✓</span>
        <h3 className="font-serif text-xl text-wine mb-2">Request Submitted</h3>
        <p className="text-sm text-ink/80 max-w-md mx-auto leading-relaxed">
          Thank you for your interest. We have dispatched our bank account details (NEFT / RTGS / IMPS credentials) and NGO compliance certificates to <strong>{form.email}</strong>. Please check your inbox shortly to complete your transfer.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-paper-rose border border-rule p-8 rounded-[2px] my-6">
      <h3 className="font-serif text-lg text-wine mb-2 font-medium">
        Request Bank Details & compliance docs
      </h3>
      <p className="text-xs text-ink/80 mb-6 leading-relaxed">
        To maintain financial trust and secure donation tracking, we dispatch our bank transfer credentials (NEFT/RTGS/IMPS numbers) and audited registration files directly to verified email addresses.
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="form-field">
          <label htmlFor="req-name" className="font-semibold text-xs tracking-wider text-rose">
            Your name
          </label>
          <input
            type="text"
            id="req-name"
            name="name"
            value={form.name}
            onChange={handleChange}
            required
            disabled={status === "submitting"}
            placeholder="Manisha Sawarkar"
            className="w-full bg-paper px-3 py-2 border border-rule focus:outline-none focus:border-rose rounded-[2px]"
          />
        </div>

        <div className="form-field">
          <label htmlFor="req-email" className="font-semibold text-xs tracking-wider text-rose">
            Email address
          </label>
          <input
            type="email"
            id="req-email"
            name="email"
            value={form.email}
            onChange={handleChange}
            required
            disabled={status === "submitting"}
            placeholder="name@domain.com"
            className="w-full bg-paper px-3 py-2 border border-rule focus:outline-none focus:border-rose rounded-[2px]"
          />
        </div>

        <div className="pt-2">
          <button
            type="submit"
            disabled={status === "submitting"}
            className="btn-primary w-full"
          >
            {status === "submitting" ? "Processing..." : "Receive Transfer Credentials →"}
          </button>
        </div>

        {status === "error" && (
          <p className="text-xs text-rose font-medium mt-2">{errorMessage}</p>
        )}
      </form>
    </div>
  );
}
