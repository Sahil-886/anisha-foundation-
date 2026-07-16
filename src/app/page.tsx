import React from "react";
import Link from "next/link";
import { homeContent } from "../../content/home";
import Ledger from "@/components/Ledger";
import PillarEntry from "@/components/PillarEntry";
import ImpactRow from "@/components/ImpactRow";
import ContactBlock from "@/components/ContactBlock";
import DonateButton from "@/components/DonateButton";
import ImageSlot from "@/components/ImageSlot";
import Section from "@/components/Section";
import { HpvCapsid, Capsomere } from "@/components/HpvCapsid";
import Divider from "@/components/Divider";

export default function Home() {
  return (
    <div>
      {/* 1. Hero Section (paper) */}
      <Section tone="paper" className="py-24 md:py-32 relative overflow-hidden capsid-hover-trigger">
        {/* Centered Capsid Watermark behind content with hover rotation */}
        <div 
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] opacity-[0.04] select-none pointer-events-none z-0 text-rose transition-transform duration-[2000ms] ease-out capsid-svg"
          aria-hidden="true"
        >
          <HpvCapsid size="100%" />
        </div>

        <div className="page-grid relative z-10">
          <div className="col-content prose-measure">
            <span className="font-mono text-xs uppercase tracking-widest text-rose font-semibold block mb-2">
              MAHARASHTRA · ESTABLISHED [2026]
            </span>
            <h1 className="text-rose font-serif font-light tracking-tight mb-4 text-5xl md:text-[5.5rem] leading-none">
              {homeContent.hero.title}
            </h1>
            <p className="text-xl font-medium tracking-wide text-wine uppercase mb-6">
              {homeContent.hero.tagline}
            </p>
            <p className="text-lg text-ink mb-8 leading-relaxed max-w-[45ch]">
              {homeContent.hero.statement}
            </p>
            <div className="flex flex-col sm:flex-row sm:items-center gap-6">
              <DonateButton label={homeContent.hero.ctaLabel} />
              <Link href="/about" className="text-link">
                Her story
              </Link>
            </div>
          </div>
        </div>
      </Section>

      {/* 2. Ledger Section (paper-rose) */}
      <Ledger />

      {/* 3. Who was Manisha Section (paper) */}
      <Section tone="paper">
        <div className="page-grid">
          <div className="col-content prose-measure">
            <h2 className="text-3xl font-serif text-wine mb-4">{homeContent.manishaIntro.title}</h2>
            <p className="text-base text-ink mb-6 leading-relaxed">
              {homeContent.manishaIntro.text}
            </p>
            <p className="mb-8">
              <Link href="/about" className="text-link">
                {homeContent.manishaIntro.linkText}
              </Link>
            </p>
          </div>
          <div className="col-content md:col-start-9 md:col-span-4 mt-8 md:mt-0 flex flex-col justify-center">
            <ImageSlot
              alt="Portrait of Manisha Sawarkar"
              caption={homeContent.manishaIntro.imageCaption}
            />
          </div>
        </div>
      </Section>

      {/* 4. Quote Band (wine, full-bleed) */}
      <Section tone="wine" className="py-16 md:py-20 relative overflow-hidden capsid-hover-trigger">
        {/* Centered Capsid Watermark behind text with hover rotation */}
        <div 
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[220px] h-[220px] opacity-[0.05] select-none pointer-events-none z-0 text-paper-rose transition-transform duration-[2000ms] ease-out capsid-svg"
          aria-hidden="true"
        >
          <HpvCapsid size="100%" />
        </div>

        <div className="page-grid relative z-10">
          <div className="col-content prose-measure">
            <blockquote className="font-serif font-light text-paper-rose text-lg md:text-2xl leading-relaxed mb-3 italic max-w-[50ch]">
              “{homeContent.quoteBand.text}”
            </blockquote>
            <cite className="font-mono text-[10px] uppercase tracking-widest text-paper-rose/50 not-italic">
              — {homeContent.quoteBand.attribution}
            </cite>
          </div>
        </div>
      </Section>

      {/* 5. The Problem Section (paper-rose) */}
      <Section tone="paper-rose" className="py-20 md:py-24">
        <div className="page-grid">
          <div className="col-content prose-measure">
            <h2 className="text-3xl font-serif text-wine mb-2">{homeContent.theProblem.title}</h2>
            <h3 className="text-xl font-mono uppercase tracking-wider text-rose mb-6 font-semibold">{homeContent.theProblem.subtitle}</h3>
            
            <p className="text-base text-ink mb-6 font-medium leading-relaxed">
              {homeContent.theProblem.intro}
            </p>

            <div className="space-y-6 text-sm text-ink mb-8">
              {homeContent.theProblem.paragraphs.map((para, i) => (
                <p key={i} className="leading-relaxed">{para}</p>
              ))}
            </div>
          </div>
          
          {/* Hand-authored SVG Chart Column */}
          <div className="col-content md:col-start-9 md:col-span-4 flex flex-col justify-center">
            <div className="bg-paper border border-rule p-6 rounded-[2px] mb-2">
              <h4 className="text-xs font-mono uppercase tracking-wider text-rose mb-6 text-center font-semibold">
                {homeContent.theProblem.chartTitle}
              </h4>
              <svg viewBox="0 0 400 220" className="w-full h-auto text-ink" aria-label="Cervical Cancer Deaths Global Share Chart">
                {/* Axis & Gridlines */}
                <line x1="50" y1="20" x2="50" y2="180" stroke="var(--rule)" strokeWidth="1" />
                <line x1="50" y1="180" x2="380" y2="180" stroke="var(--rule)" strokeWidth="1" />
                <line x1="50" y1="60" x2="380" y2="60" stroke="var(--rule)" strokeWidth="1" strokeDasharray="3 3" opacity="0.5" />
                <line x1="50" y1="120" x2="380" y2="120" stroke="var(--rule)" strokeWidth="1" strokeDasharray="3 3" opacity="0.5" />

                {/* Y-Axis Labels */}
                <text x="40" y="64" className="text-[10px] font-mono fill-ink/60" textAnchor="end">75%</text>
                <text x="40" y="124" className="text-[10px] font-mono fill-ink/60" textAnchor="end">25%</text>
                <text x="40" y="184" className="text-[10px] font-mono fill-ink/60" textAnchor="end">0%</text>

                {/* India Bar (Rose) */}
                <rect x="100" y="120" width="60" height="60" fill="var(--rose)" />
                <text x="130" y="110" className="text-xs font-mono font-semibold fill-rose" textAnchor="middle">23%</text>
                <text x="130" y="200" className="text-xs font-sans fill-ink" textAnchor="middle">India (80k)</text>

                {/* Rest of World Bar (Teal) */}
                <rect x="240" y="60" width="60" height="120" fill="var(--teal)" />
                <text x="270" y="50" className="text-xs font-mono font-semibold fill-teal" textAnchor="middle">77%</text>
                <text x="270" y="200" className="text-xs font-sans fill-ink" textAnchor="middle">Rest of World</text>
              </svg>
            </div>
            <span className="text-[10px] font-mono text-rose/80 text-center block">
              {homeContent.theProblem.chartSource}
            </span>
          </div>
        </div>
      </Section>

      {/* 6. How a camp works Section (paper) */}
      <Section tone="paper" className="py-20 md:py-24">
        <div className="page-grid">
          <div className="col-content prose-measure mb-10">
            <h2 className="text-3xl font-serif text-wine mb-4">{homeContent.howCampWorks.title}</h2>
            <p className="text-base text-ink leading-relaxed">{homeContent.howCampWorks.intro}</p>
          </div>
          <div className="col-wide grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {homeContent.howCampWorks.steps.map((step, idx) => (
              <div 
                key={idx} 
                className="group bg-paper-rose/30 hover:bg-paper-rose border border-rule/60 hover:border-rose p-6 rounded-[2px] transition-all duration-300 flex flex-col gap-3"
              >
                <span className="font-serif italic text-3xl text-rose/35 group-hover:text-rose font-light block transition-colors duration-300">
                  {step.num}
                </span>
                <h4 className="text-[11px] lg:text-xs font-bold text-wine uppercase tracking-wide whitespace-nowrap">
                  {step.title}
                </h4>
                <p className="text-xs text-ink opacity-85 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Divider />

      {/* 7. Three pillars (paper) */}
      <Section tone="paper">
        <div className="page-grid">
          <div className="col-wide">
            <h2 className="text-3xl font-serif text-wine mb-4">Core Initiatives</h2>
            <div className="border-t border-rule mt-4">
              {homeContent.pillars.map((pillar) => (
                <PillarEntry
                  key={pillar.slug}
                  slug={pillar.slug}
                  title={pillar.title}
                  description={pillar.description}
                />
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Divider />

      {/* 8. Impact to date (paper) */}
      <Section tone="paper">
        <div className="page-grid">
          <div className="col-content">
            <h2 className="text-3xl font-serif text-wine mb-4">Verified Impact</h2>
            <p className="text-sm font-medium text-rose mb-1">
              We publish numbers only after they are verified against camp records. These fields stay empty until then.
            </p>
            <p className="text-xs opacity-70 mb-6">
              In accordance with our data policy, audits are conducted continuously by regional coordinators.
            </p>
            <div className="border-t border-rule">
              {homeContent.impact.map((item, index) => (
                <ImpactRow
                  key={index}
                  label={item.label}
                  value={item.value}
                />
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* 9. FAQ Section (paper-rose) */}
      <Section tone="paper-rose">
        <div className="page-grid">
          <div className="col-content">
            <h2 className="text-3xl font-serif text-wine mb-4">Frequently Asked Questions</h2>
            <p className="text-sm opacity-85 mb-8">
              Verified clinical and administrative responses regarding our campaigns and support programs.
            </p>
            <div className="border-t border-rule">
              {homeContent.faqs.map((faq, index) => (
                <details key={index} className="faq-details">
                  <summary className="faq-summary">
                    {faq.question}
                  </summary>
                  <div className="faq-answer">
                    <p>{faq.answer}</p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* 10. Closing CTA Section (wine, full-bleed) */}
      <Section tone="wine" id="closing-cta" className="py-24 text-center">
        <div className="page-grid">
          <div className="col-full flex flex-col items-center justify-center gap-6">
            <p className="font-serif italic text-2xl md:text-3xl text-paper-rose max-w-[32ch] leading-relaxed">
              Help us prevent cervical cancer and nurture grassroots talent in regional Maharashtra.
            </p>
            <div className="flex flex-col sm:flex-row sm:items-center justify-center gap-6 mt-4">
              <DonateButton label="Donate to the Mission" />
              <Link href="/support#volunteer" className="text-link font-medium">
                Volunteer with us
              </Link>
            </div>
          </div>
        </div>
      </Section>

      {/* 11. Contact Section (paper) */}
      <ContactBlock />
    </div>
  );
}
