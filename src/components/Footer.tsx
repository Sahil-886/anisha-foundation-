import React from "react";
import Link from "next/link";
import { siteConfig } from "../../content/site";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="page-grid py-12 gap-y-8">
        {/* Col 1: Logo & Mission Statement (cols 1-4) */}
        <div className="col-span-4 flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <img
              src="/logo.png"
              alt={`${siteConfig.name} Logo`}
              className="h-8 w-auto grayscale brightness-200"
            />
            <span className="font-serif text-lg tracking-wider text-paper-rose uppercase">
              {siteConfig.name}
            </span>
          </div>
          <p className="text-sm opacity-80 max-w-xs font-serif italic">
            “Her Ideals, Our Mission.” Keeping her commitments alive through direct public health and youth talent initiatives.
          </p>
        </div>

        {/* Col 2: Initiatives (cols 5-6) */}
        <div className="col-span-2 md:col-start-5 flex flex-col gap-3">
          <h5 className="font-mono text-xs uppercase tracking-wider opacity-60">Initiatives</h5>
          <ul className="text-sm space-y-2">
            <li>
              <Link href="/initiatives/hpv-vaccination">HPV Vaccination</Link>
            </li>
            <li>
              <Link href="/initiatives/sports">Sports Talent</Link>
            </li>
            <li>
              <Link href="/initiatives/disability-justice">Disability Justice</Link>
            </li>
          </ul>
        </div>

        {/* Col 3: Navigation (cols 7-8) */}
        <div className="col-span-2 md:col-start-7 flex flex-col gap-3">
          <h5 className="font-mono text-xs uppercase tracking-wider opacity-60">General</h5>
          <ul className="text-sm space-y-2">
            {siteConfig.navItems.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Col 4: Contact & Registration Stub (cols 9-12) */}
        <div className="col-span-4 md:col-start-9 flex flex-col gap-4">
          <div>
            <h5 className="font-mono text-xs uppercase tracking-wider opacity-60 mb-2">Contact Operations</h5>
            <p className="text-sm opacity-85">{siteConfig.contact.address}</p>
            <p className="text-sm mt-1">
              Email:{" "}
              <a href={`mailto:${siteConfig.contact.email}`} className="underline">
                {siteConfig.contact.email}
              </a>
            </p>
          </div>

          <div className="border-t border-paper-rose/10 pt-3">
            <h5 className="font-mono text-xs uppercase tracking-wider opacity-50 mb-1">Compliance credentials</h5>
            <ul className="text-xs opacity-70 space-y-1 font-mono">
              <li>{siteConfig.contact.registration.eightyG}</li>
              <li>{siteConfig.contact.registration.twelveA}</li>
              <li>{siteConfig.contact.registration.darpan}</li>
              <li>{siteConfig.contact.registration.pan}</li>
            </ul>
          </div>
        </div>

        {/* Copyright Colophon Row (cols 1-12) */}
        <div className="col-full border-t border-paper-rose/15 mt-8 pt-6 flex flex-col sm:flex-row justify-between gap-4 text-xs opacity-50">
          <span>&copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</span>
          <span>Statically compiled. Maharashtra, India.</span>
        </div>
      </div>
    </footer>
  );
}
