import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { supportContent } from "../../../content/support";
import Section from "@/components/Section";
import BankRequestForm from "@/components/BankRequestForm";

export const metadata: Metadata = {
  title: "Donate",
  description: "Support our initiatives through direct bank transfers. Review our compliance documentation and registration status.",
};

export default function SupportPage() {
  return (
    <Section tone="paper" className="py-16 md:py-24">
      <div className="page-grid">
        {/* Main Content Column */}
        <div className="col-content prose-measure">
          <h1 className="text-4xl font-serif font-light tracking-tight text-rose mb-4">
            Donate
          </h1>
          <p className="text-base text-ink mb-12">
            {supportContent.intro}
          </p>

          {/* Section: Direct Bank Transfer */}
          <section className="mb-12">
            <h2 className="text-2xl font-serif font-medium text-ink mb-4">
              {supportContent.donate.title}
            </h2>
            <p className="text-sm opacity-85 mb-4">
              {supportContent.donate.description}
            </p>

            <BankRequestForm />

            <p className="text-xs italic text-rose mb-8">
              {supportContent.donate.taxExemptNote}
            </p>
          </section>

          {/* Section: Volunteer */}
          <section id="volunteer" className="border-t border-rule pt-8 mb-12">
            <h2 className="text-2xl font-serif font-medium text-ink mb-4">
              {supportContent.volunteer.title}
            </h2>
            <p className="text-base text-ink mb-4">
              {supportContent.volunteer.description}
            </p>
            <p className="text-sm font-medium">
              {supportContent.volunteer.emailPrompt}
            </p>
          </section>

          {/* Section: Compliance Details */}
          <section className="border-t border-rule pt-8">
            <h2 className="text-2xl font-serif font-medium text-ink mb-4">
              {supportContent.trustBlock.title}
            </h2>
            <p className="text-xs opacity-75 mb-6">
              Anisha Foundation is registered in Maharashtra, India. All registration numbers and status parameters are published here to maintain compliance.
            </p>
            <div className="space-y-1">
              <div className="trust-field">
                <span className="trust-field__label">Permanent Account Number (PAN)</span>
                <span className="trust-field__value">{supportContent.trustBlock.pan}</span>
              </div>
              <div className="trust-field">
                <span className="trust-field__label">Tax Deduction Account Number (TAN)</span>
                <span className="trust-field__value">{supportContent.trustBlock.tan}</span>
              </div>
              <div className="trust-field">
                <span className="trust-field__label">Section 80G Registration</span>
                <span className="trust-field__value">{supportContent.trustBlock.eightyG}</span>
              </div>
              <div className="trust-field">
                <span className="trust-field__label">Section 12A Registration</span>
                <span className="trust-field__value">{supportContent.trustBlock.twelveA}</span>
              </div>
              <div className="trust-field">
                <span className="trust-field__label">NGO Darpan Registration</span>
                <span className="trust-field__value">{supportContent.trustBlock.darpan}</span>
              </div>
            </div>
          </section>
        </div>
      </div>
    </Section>
  );
}
