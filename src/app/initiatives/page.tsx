import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { initiatives } from "../../../content/initiatives";
import DonateButton from "@/components/DonateButton";
import Section from "@/components/Section";

export const metadata: Metadata = {
  title: "Initiatives",
  description: "The core projects of Anisha Foundation: HPV vaccination, grassroots youth sports, and disability justice.",
};

export default function InitiativesIndex() {
  return (
    <Section tone="paper" className="py-16 md:py-24">
      <div className="page-grid">
        <div className="col-content prose-measure mb-12">
          <h1 className="text-4xl font-serif font-light tracking-tight text-rose mb-4">
            Our Initiatives
          </h1>
          <p className="text-base text-ink mb-6">
            We structure our operations into distinct programs to ensure clarity of execution and measurement. Each initiative addresses a specific gap in Maharashtra's public infrastructure.
          </p>
          <DonateButton label="Support our work" />
        </div>

        <div className="col-wide border-t border-rule mt-6">
          {initiatives.map((pillar) => (
            <div key={pillar.slug} className="py-8 border-b border-rule">
              <h2 className="text-2xl font-serif font-medium text-ink mb-2">
                {pillar.title}
              </h2>
              <p className="text-sm text-wine font-medium uppercase tracking-wider mb-3">
                {pillar.subtitle}
              </p>
              <p className="text-base text-ink mb-4 max-w-[65ch]">
                {pillar.description[0]}
              </p>
              <Link href={`/initiatives/${pillar.slug}`} className="text-link">
                View initiative details
              </Link>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
