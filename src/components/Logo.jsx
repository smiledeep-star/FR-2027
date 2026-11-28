/
import React from "react";

export default function Logo({ className = "" }) {
  return (
    <img
      src="/esummit-logo-theme-orange.png"
      alt="E-Summit Logo"
      className={`h-14 md:h-16 w-auto object-contain ${className}`}
    />
  );
}

