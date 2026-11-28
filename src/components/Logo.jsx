

import React from "react";

export default function Logo({ className = "" }) {
  return (
    <img
      src="/esummit_logo_orange.svg"
      alt="E-Summit Logo"
      className={`h-14 md:h-16 w-auto object-contain ${className}`}
    />
  );
}
