"use client";

import { useState } from "react";
import { codeToEmoji } from "@/lib/flag-data";

interface FlagImageProps {
  code: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const WIDTHS = { sm: 40, md: 80, lg: 320 };

export default function FlagImage({ code, size = "lg", className = "" }: FlagImageProps) {
  const [error, setError] = useState(false);
  const w = WIDTHS[size];

  if (error) {
    const fontSize = size === "lg" ? 120 : size === "md" ? 48 : 24;
    return (
      <span className={className} style={{ fontSize, lineHeight: 1.1 }}>
        {codeToEmoji(code)}
      </span>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`https://flagcdn.com/w${w}/${code}.png`}
      srcSet={`https://flagcdn.com/w${w * 2}/${code}.png 2x`}
      alt="Flag"
      width={w}
      height={Math.round(w * 0.75)}
      onError={() => setError(true)}
      className={`inline-block object-contain ${className}`}
      loading={size === "lg" ? "eager" : "lazy"}
    />
  );
}
