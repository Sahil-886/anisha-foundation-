"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "../../content/site";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`site-header sticky top-0 z-50 ${scrolled ? "scrolled" : ""}`}>
      <div className="site-header__inner">
        <Link href="/" className="site-header__logo">
          {!logoError && (
            <img
              src="/logo.png"
              alt={`${siteConfig.name} Logo`}
              className="site-header__logo-img h-10 w-auto"
              onError={() => setLogoError(true)}
            />
          )}
          <span className="site-header__logo-text font-serif text-rose font-medium text-lg uppercase tracking-wider">
            {siteConfig.name}
          </span>
        </Link>

        {/* Mobile menu toggle */}
        <button
          className="nav-toggle"
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-label="Toggle menu"
        >
          <svg
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.5}
          >
            {isOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>

        <nav className={`site-header__nav ${isOpen ? "open" : ""}`}>
          {siteConfig.navItems.map((item) => {
            const isDonate = item.href === "/support";
            const isActive = pathname === item.href;

            if (isDonate) {
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="bg-rose text-paper px-4 py-1.5 rounded-[2px] font-semibold text-xs tracking-wider uppercase text-white hover:bg-wine hover:text-white transition-all"
                >
                  {item.label}
                </Link>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className={isActive ? "nav-link-active" : ""}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
