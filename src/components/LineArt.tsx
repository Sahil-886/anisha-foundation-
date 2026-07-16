import React from "react";

interface SvgProps extends React.SVGProps<SVGSVGElement> {
  size?: number | string;
}

// Sports Talent Motif: Minimalist athletic running track lane lines (curves & numbers)
export function SportsTrackSvg({ className = "", size = 120, ...props }: SvgProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="0.75"
      aria-hidden="true"
      {...props}
    >
      {/* Concentric curved track lines */}
      <path d="M 10,90 A 80,80 0 0,1 90,10" />
      <path d="M 22,90 A 68,68 0 0,1 90,22" />
      <path d="M 34,90 A 56,56 0 0,1 90,34" />
      <path d="M 46,90 A 44,44 0 0,1 90,46" />
      
      {/* Starting lines & ticks */}
      <line x1="10" y1="90" x2="46" y2="90" />
      <line x1="90" y1="10" x2="90" y2="46" />

      <line x1="25" y1="70" x2="35" y2="75" strokeWidth="0.5" />
      <line x1="45" y1="50" x2="55" y2="55" strokeWidth="0.5" />

      {/* Lane Numbers */}
      <text x="16" y="86" fontSize="5" fontFamily="monospace" fill="currentColor" stroke="none" textAnchor="middle">1</text>
      <text x="28" y="86" fontSize="5" fontFamily="monospace" fill="currentColor" stroke="none" textAnchor="middle">2</text>
      <text x="40" y="86" fontSize="5" fontFamily="monospace" fill="currentColor" stroke="none" textAnchor="middle">3</text>
    </svg>
  );
}

// Disability Justice Motif: Geometric blueprints/ramp contours and coordinate grids
export function BlueprintRampSvg({ className = "", size = 120, ...props }: SvgProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="0.75"
      aria-hidden="true"
      {...props}
    >
      {/* Isometric coordinate grid lines */}
      <line x1="10" y1="80" x2="90" y2="40" />
      <line x1="10" y1="40" x2="90" y2="80" />
      
      {/* Ramp projection lines */}
      <path d="M 10,80 L 50,45 L 90,40" strokeWidth="1.2" />
      <path d="M 10,40 L 50,55 L 90,80" strokeWidth="1.2" />
      
      {/* Structural dimensions & angle arrows */}
      <path d="M 50,45 L 50,75" strokeDasharray="2 2" />
      <circle cx="50" cy="45" r="2" fill="currentColor" />
      <circle cx="50" cy="55" r="2" fill="currentColor" />
      <circle cx="10" cy="80" r="1.5" fill="currentColor" />
      <circle cx="90" cy="40" r="1.5" fill="currentColor" />

      {/* Degree ticks */}
      <path d="M 30,70 A 15,15 0 0,1 35,62" />
      <text x="28" y="60" fontSize="4.5" fontFamily="monospace" fill="currentColor" stroke="none">1:12</text>
      
      <text x="54" y="65" fontSize="4.5" fontFamily="monospace" fill="currentColor" stroke="none">slope</text>
    </svg>
  );
}
