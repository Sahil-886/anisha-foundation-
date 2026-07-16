import React from "react";
import type { Metadata } from "next";
import { aboutContent } from "../../../content/about";
import DonateButton from "@/components/DonateButton";
import Section from "@/components/Section";

export const metadata: Metadata = {
  title: "Manisha’s Story",
  description: "The life, ideals, and story of Manisha Sawarkar, whose legacy forms the foundation of our work.",
};

export default function About() {
  const firstPara = aboutContent.paragraphs[0];
  const secondPara = aboutContent.paragraphs[1];
  const otherParas = aboutContent.paragraphs.slice(2);

  return (
    <Section tone="paper" className="py-16 md:py-24">
      <div className="page-grid relative">
        {/* Left/Center Column: Main Biography */}
        <div className="col-content prose-measure">
          <header className="mb-12">
            <h1 className="text-5xl font-serif font-light tracking-tight text-rose mb-2">
              {aboutContent.title}
            </h1>
            <p className="font-mono text-sm tracking-widest text-wine uppercase">
              {aboutContent.subtitle}
            </p>
          </header>

          <div className="about-prose">
            {/* Lead paragraph at text-lg with 3-line drop cap */}
            <p className="text-lg font-medium text-ink leading-relaxed mb-8 drop-cap">
              {firstPara}
            </p>

            <p className="text-base text-ink mb-6">
              {secondPara}
            </p>

            {/* Mobile Pull-Quote (hidden on desktop) */}
            <blockquote className="pull-quote md:hidden">
              “{aboutContent.pullQuote}”
            </blockquote>

            {otherParas.map((para, index) => (
              <p key={index} className="text-base text-ink mb-6">
                {para}
              </p>
            ))}
          </div>

          <div className="border-t border-rule mt-12 pt-8">
            <p className="text-sm opacity-75 mb-6">
              Our work in vaccination camps and sports development is directly inspired by these ideals.
            </p>
            <DonateButton label="Support our work" />
          </div>
        </div>

        {/* Right Margin: Desktop Pull-Quote Sidebar (cols 9-12) */}
        <aside className="col-start-9 col-span-4 hidden md:block self-start mt-48 z-10">
          <blockquote className="font-serif italic text-2xl text-wine border-l-2 border-rose pl-6 leading-relaxed">
            “{aboutContent.pullQuote}”
          </blockquote>
        </aside>
      </div>
    </Section>
  );
}
