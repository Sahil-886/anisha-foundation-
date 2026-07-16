import React from "react";
import { Capsomere } from "./HpvCapsid";

export default function Divider() {
  return (
    <div className="w-full bg-paper py-6 border-b border-rule overflow-hidden">
      <div className="divider-ornament">
        <div className="divider-line" />
        <Capsomere size={20} className="text-rule flex-shrink-0" />
        <div className="divider-line" />
      </div>
    </div>
  );
}
