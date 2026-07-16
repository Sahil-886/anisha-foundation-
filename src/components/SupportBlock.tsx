import React from "react";
import Link from "next/link";
import DonateButton from "./DonateButton";

export default function SupportBlock() {
  return (
    <section className="section">
      <div className="page-grid">
        <div className="col-content prose-measure">
          <h2 className="section-title">Support Our Mission</h2>
          <p className="mb-6">
            We are funded entirely by individual donations and grants. All support goes directly toward executing our HPV vaccination camps and junior sports training initiatives in Maharashtra.
          </p>
          <div className="flex flex-col sm:flex-row sm:items-center gap-6">
            <DonateButton label="Support our work" />
            <Link href="/support#volunteer" className="text-link">
              Volunteer with us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
