import React from "react";

interface ImpactRowProps {
  label: string;
  value?: string;
}

export default function ImpactRow({ label, value }: ImpactRowProps) {
  return (
    <div className="impact-row">
      <span className="impact-row__label">
        <span className="impact-row__status" aria-hidden="true" />
        {label}
      </span>
      <span className="impact-row__value">{value ?? "—"}</span>
    </div>
  );
}
