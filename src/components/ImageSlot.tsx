import React from "react";
import Image from "next/image";

interface ImageSlotProps {
  src?: string;
  alt: string;
  caption: string;
  width?: number;
  height?: number;
}

export default function ImageSlot({ src, alt, caption, width = 600, height = 400 }: ImageSlotProps) {
  if (src) {
    return (
      <div className="flex flex-col gap-2 group">
        <div className="relative overflow-hidden rounded-[2px] border border-rule group-hover:border-rose transition-colors duration-300">
          <Image
            src={src}
            alt={alt}
            width={width}
            height={height}
            className="w-full h-auto object-cover group-hover:scale-[1.02] transition-transform duration-500"
          />
        </div>
        <span className="text-xs italic text-rose">{caption}</span>
      </div>
    );
  }

  return (
    <div className="image-slot group hover:border-rose transition-colors duration-300">
      {/* Structural coordinates marker to anchor the blueprint design */}
      <span className="absolute top-3 right-4 font-mono text-[9px] text-rose/40 select-none tracking-wider group-hover:text-rose/80 transition-colors">
        19.7515° N, 75.7139° E
      </span>

      {/* Editorial corner crop mark for premium aesthetic */}
      <div className="image-slot-corner-br group-hover:border-rose transition-colors" />
      <span className="image-slot__caption group-hover:border-rose transition-colors">
        {caption}
      </span>
    </div>
  );
}
