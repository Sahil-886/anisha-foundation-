import React from "react";

interface SvgProps extends React.SVGProps<SVGSVGElement> {
  size?: number | string;
}

export function HpvCapsid({ className = "", size = 200, ...props }: SvgProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      className={className}
      fill="none"
      stroke="currentColor"
      aria-hidden="true"
      {...props}
    >
      {/* Outer structural dashed circle representing the viral lipid envelope */}
      <circle cx="50" cy="50" r="48" strokeWidth="0.25" strokeDasharray="1.5 1.5" />

      {/* 72 pentameric capsomeres wireframe arrangement */}
      {/* Central pentamer (Level 1) */}
      <polygon points="50,38 59,45 56,56 44,56 41,45" strokeWidth="0.8" />

      {/* Inner links representing capsid core spacing */}
      <line x1="50" y1="38" x2="50" y2="23" strokeWidth="0.4" />
      <line x1="59" y1="45" x2="73" y2="40" strokeWidth="0.4" />
      <line x1="56" y1="56" x2="65" y2="70" strokeWidth="0.4" />
      <line x1="44" y1="56" x2="35" y2="70" strokeWidth="0.4" />
      <line x1="41" y1="45" x2="27" y2="40" strokeWidth="0.4" />

      {/* Middle pentamers (Level 2 nodes) */}
      <polygon points="50,17 54,20 52,25 48,25 46,20" strokeWidth="0.7" />
      <polygon points="73,35 77,37 75,42 71,42 69,37" strokeWidth="0.7" />
      <polygon points="65,65 69,67 67,72 63,72 61,67" strokeWidth="0.7" />
      <polygon points="35,65 39,67 37,72 33,72 31,67" strokeWidth="0.7" />
      <polygon points="27,35 31,37 29,42 25,42 23,37" strokeWidth="0.7" />

      {/* Geodesic triangular mesh bonds */}
      <line x1="50" y1="23" x2="73" y2="40" strokeWidth="0.3" />
      <line x1="73" y1="40" x2="65" y2="70" strokeWidth="0.3" />
      <line x1="65" y1="70" x2="35" y2="70" strokeWidth="0.3" />
      <line x1="35" y1="70" x2="27" y2="40" strokeWidth="0.3" />
      <line x1="27" y1="40" x2="50" y2="23" strokeWidth="0.3" />

      {/* Hexameric intersection lines */}
      <line x1="50" y1="23" x2="59" y2="45" strokeWidth="0.35" />
      <line x1="73" y1="40" x2="56" y2="56" strokeWidth="0.35" />
      <line x1="65" y1="70" x2="44" y2="56" strokeWidth="0.35" />
      <line x1="35" y1="70" x2="41" y2="45" strokeWidth="0.35" />
      <line x1="27" y1="40" x2="50" y2="38" strokeWidth="0.35" />

      {/* Outer ring pentamers (Level 3 nodes) */}
      <polygon points="50,5 53,7 52,11 48,11 47,7" strokeWidth="0.6" />
      <polygon points="88,27 91,29 89,33 85,33 84,29" strokeWidth="0.6" />
      <polygon points="76,82 79,84 77,88 73,88 72,84" strokeWidth="0.6" />
      <polygon points="24,82 27,84 25,88 21,88 20,84" strokeWidth="0.6" />
      <polygon points="12,27 15,29 13,33 9,33 8,29" strokeWidth="0.6" />

      {/* Connecting outer boundary lines */}
      <line x1="50" y1="9" x2="88" y2="31" strokeWidth="0.3" />
      <line x1="88" y1="31" x2="76" y2="86" strokeWidth="0.3" />
      <line x1="76" y1="86" x2="24" y2="86" strokeWidth="0.3" />
      <line x1="24" y1="86" x2="12" y2="31" strokeWidth="0.3" />
      <line x1="12" y1="31" x2="50" y2="9" strokeWidth="0.3" />

      {/* Internal lattice wireframe reinforcement */}
      <line x1="50" y1="9" x2="50" y2="20" strokeWidth="0.25" />
      <line x1="88" y1="31" x2="75" y2="40" strokeWidth="0.25" />
      <line x1="76" y1="86" x2="67" y2="72" strokeWidth="0.25" />
      <line x1="24" y1="86" x2="33" y2="72" strokeWidth="0.25" />
      <line x1="12" y1="31" x2="25" y2="40" strokeWidth="0.25" />
    </svg>
  );
}

export function Capsomere({ className = "", size = 24, ...props }: SvgProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      className={className}
      fill="none"
      stroke="currentColor"
      aria-hidden="true"
      {...props}
    >
      <polygon points="50,15 82,38 70,76 30,76 18,38" strokeWidth="6" />
    </svg>
  );
}
