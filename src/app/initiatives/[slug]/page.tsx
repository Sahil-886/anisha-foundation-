import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { initiatives } from "../../../../content/initiatives";
import ImageSlot from "@/components/ImageSlot";
import ImpactRow from "@/components/ImpactRow";
import DonateButton from "@/components/DonateButton";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return initiatives.map((init) => ({
    slug: init.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const initiative = initiatives.find((item) => item.slug === slug);
  if (!initiative) return { title: "Not Found" };

  return {
    title: initiative.title,
    description: initiative.subtitle,
  };
}

export default async function InitiativePage({ params }: PageProps) {
  const { slug } = await params;
  const initiative = initiatives.find((item) => item.slug === slug);

  if (!initiative) {
    notFound();
  }

  return (
    <article className="section py-16 md:py-24">
      <div className="page-grid">
        {/* Back Link */}
        <div className="col-full mb-8">
          <Link href="/initiatives" className="text-link text-xs uppercase tracking-wider">
            Back to initiatives
          </Link>
        </div>

        {/* Left Side: Text Details */}
        <div className="col-content prose-measure">
          <h1 className="text-4xl font-serif font-light tracking-tight text-rose mb-3">
            {initiative.title}
          </h1>
          <p className="text-lg font-medium text-wine leading-snug mb-8">
            {initiative.subtitle}
          </p>

          <div className="text-base text-ink space-y-6 mb-12">
            {initiative.description.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <div className="border-t border-rule pt-8 mt-8">
            <h3 className="section-title">Support This Work</h3>
            <p className="text-sm opacity-75 mb-6">
              You can support this program directly via a bank transfer donation or by volunteering.
            </p>
            <DonateButton label={`Donate to ${initiative.title}`} />
          </div>
        </div>

        {/* Right Side: Photo Fallback / Graphic Watermark & Specific Impact */}
        <div className="col-content md:col-start-9 md:col-span-4 mt-12 md:mt-0 flex flex-col gap-8 relative">
          {slug === "hpv-vaccination" ? (
            /* Line-art awareness ribbon watermark for HPV page */
            <div 
              className="absolute right-[-120px] top-0 w-[400px] h-[400px] opacity-[0.12] select-none pointer-events-none z-0 text-teal hidden md:block"
              style={{ transform: "rotate(15deg)" }}
              aria-hidden="true"
            >
              <svg viewBox="0 0 100 100" className="w-full h-full fill-none stroke-current" strokeWidth="1.5">
                <path d="M 35,90 Q 40,65 48,45 C 53,30 58,20 50,15 C 42,20 47,30 52,45 Q 60,65 65,90" />
                <path d="M 35,90 L 41,75" />
                <path d="M 65,90 L 59,75" />
              </svg>
            </div>
          ) : (
            <div className="flex flex-col gap-2 z-10">
              <h3 className="section-title">Visual Record</h3>
              <ImageSlot
                src={initiative.image}
                alt={initiative.title}
                caption={initiative.imageCaption}
              />
            </div>
          )}

          <div className="flex flex-col gap-2">
            <h3 className="section-title">Program Metrics</h3>
            <div className="border-t border-rule">
              {initiative.impact.map((metric, index) => (
                <ImpactRow
                  key={index}
                  label={metric.label}
                  value={metric.value}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
