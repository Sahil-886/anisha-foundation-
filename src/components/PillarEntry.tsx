import React from "react";
import Link from "next/link";
import { HpvCapsid } from "./HpvCapsid";
import { SportsTrackSvg, BlueprintRampSvg } from "./LineArt";

interface PillarEntryProps {
  slug: string;
  title: string;
  description: string;
}

export default function PillarEntry({ slug, title, description }: PillarEntryProps) {
  let icon = null;
  if (slug === "hpv-vaccination") {
    icon = (
      <HpvCapsid 
        size={36} 
        className="text-rose/80 group-hover:text-rose group-hover:scale-110 transition-all duration-300" 
      />
    );
  } else if (slug === "sports") {
    icon = (
      <SportsTrackSvg 
        size={36} 
        className="text-rose/80 group-hover:text-rose group-hover:scale-110 transition-all duration-300" 
      />
    );
  } else if (slug === "disability-justice") {
    icon = (
      <BlueprintRampSvg 
        size={36} 
        className="text-rose/80 group-hover:text-rose group-hover:scale-110 transition-all duration-300" 
      />
    );
  }

  return (
    <div className="pillar-entry group">
      <div className="flex items-start gap-4">
        {icon && (
          <div className="hidden sm:block pt-1 select-none pointer-events-none">
            {icon}
          </div>
        )}
        <div className="flex-grow">
          <h4 className="pillar-entry__title group-hover:text-rose transition-colors duration-200">
            {title}
          </h4>
          <p className="pillar-entry__desc">
            {description}
          </p>
        </div>
      </div>
      <div className="md:text-right mt-2 md:mt-0">
        <Link href={`/initiatives/${slug}`} className="text-link">
          Learn more
        </Link>
      </div>
    </div>
  );
}
