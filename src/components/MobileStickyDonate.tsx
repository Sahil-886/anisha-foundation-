"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";

export default function MobileStickyDonate() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const targetElement = document.getElementById("closing-cta") || document.getElementById("contact");
    if (!targetElement) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(!entry.isIntersecting);
      },
      {
        threshold: 0.05,
      }
    );

    observer.observe(targetElement);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      className={`fixed bottom-0 left-0 right-0 bg-paper border-t border-rule py-3 px-4 z-40 block sm:hidden transition-transform duration-300 safe-bottom-padding ${
        isVisible ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <Link
        href="/support"
        className="btn-primary w-full block text-center py-3"
      >
        Donate
      </Link>
    </div>
  );
}
