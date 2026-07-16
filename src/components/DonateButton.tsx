import React from "react";
import Link from "next/link";

interface DonateButtonProps {
  label?: string;
  className?: string;
}

export default function DonateButton({ label = "Donate", className = "" }: DonateButtonProps) {
  return (
    <Link href="/support" className={`btn-primary ${className}`}>
      {label}
    </Link>
  );
}
