import React from "react";

export type SectionTone = "paper" | "paper-rose" | "wine";

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  tone: SectionTone;
  children: React.ReactNode;
  className?: string;
}

export default function Section({ tone, children, className = "", ...props }: SectionProps) {
  let toneClass = "";
  if (tone === "paper") {
    toneClass = "bg-paper text-ink border-b border-rule";
  } else if (tone === "paper-rose") {
    toneClass = "bg-paper-rose text-ink border-b border-rule";
  } else if (tone === "wine") {
    toneClass = "bg-wine text-paper-rose border-none";
  }

  return (
    <section className={`section-band ${toneClass} ${className}`} {...props}>
      {children}
    </section>
  );
}
