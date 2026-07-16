"use client";

import React, { useEffect, useRef, useState } from "react";
import { homeContent } from "../../content/home";
import Section from "./Section";

function LedgerRow({ ideal, mission }: { ideal: string; mission: string }) {
  const [revealed, setRevealed] = useState(false);
  const rowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) {
      setRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true);
          observer.unobserve(entry.target);
        }
      },
      {
        threshold: 0.15,
        rootMargin: "0px 0px -5% 0px",
      }
    );

    if (rowRef.current) {
      observer.observe(rowRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div ref={rowRef} className="ledger-pair relative z-10">
      {/* Ideal Column (Newsreader italic, large clamp size, wine color) */}
      <div className="ledger-ideal">
        “{ideal}”
      </div>
      {/* Mission Column (Mukta 500, base text size, baseline aligned) */}
      <div className={`ledger-mission ${revealed ? "revealed" : ""}`}>
        {mission}
      </div>
    </div>
  );
}

export default function Ledger() {
  return (
    <Section tone="paper-rose" className="relative overflow-hidden">
      {/* 4% Opacity Watermark Logo centered behind ledger */}
      <div 
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] opacity-[0.04] select-none pointer-events-none z-0 grayscale" 
        style={{ mixBlendMode: "multiply" }}
        aria-hidden="true"
      >
        <img src="/logo.png" alt="" className="w-full h-full object-contain" />
      </div>

      <div className="page-grid relative z-10">
        <div className="col-wide">
          <h2 className="section-title">Her Ideals · Our Mission</h2>
          <div className="flex flex-col">
            {homeContent.ledger.map((pair, index) => (
              <LedgerRow
                key={index}
                ideal={pair.ideal}
                mission={pair.mission}
              />
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
