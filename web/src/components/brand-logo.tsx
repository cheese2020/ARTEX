"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

export function BrandMark({ className, size = 32 }: { className?: string; size?: number }) {
  const id = React.useId().replace(/:/g, "");
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("shrink-0", className)}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`artex-bg-${id}`} x1="4" y1="4" x2="36" y2="36" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#4f46e5" />
          <stop offset="55%" stopColor="#2563eb" />
          <stop offset="100%" stopColor="#06b6d4" />
        </linearGradient>
        <linearGradient id={`artex-stroke-${id}`} x1="8" y1="6" x2="32" y2="34" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#e0f2fe" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#a5f3fc" stopOpacity="0.65" />
        </linearGradient>
      </defs>
      {/* Outer rounded shield plate */}
      <rect x="2" y="2" width="36" height="36" rx="10" fill={`url(#artex-bg-${id})`} />
      <rect
        x="2.75"
        y="2.75"
        width="34.5"
        height="34.5"
        rx="9.25"
        stroke="white"
        strokeOpacity="0.22"
        strokeWidth="1.5"
      />
      {/* Hexagonal defense lattice */}
      <path
        d="M20 8.5L30 14.2V25.8L20 31.5L10 25.8V14.2L20 8.5Z"
        stroke={`url(#artex-stroke-${id})`}
        strokeWidth="1.6"
        strokeLinejoin="round"
        fill="white"
        fillOpacity="0.06"
      />
      {/* Stylized 'A' apex + autonomous node nexus */}
      <path
        d="M14.5 25.5L20 13.5L25.5 25.5"
        stroke="white"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M16.8 21.8H23.2" stroke="#67e8f9" strokeWidth="2" strokeLinecap="round" />
      <circle cx="20" cy="13.5" r="2.2" fill="#ffffff" />
      <circle cx="14.5" cy="25.5" r="1.6" fill="#a5f3fc" />
      <circle cx="25.5" cy="25.5" r="1.6" fill="#a5f3fc" />
    </svg>
  );
}

export function BrandLogo({
  subtitle,
  compact = false,
  inverted = false,
  className,
}: {
  subtitle?: string;
  compact?: boolean;
  inverted?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("flex min-w-0 items-center gap-2.5", className)}>
      <BrandMark size={compact ? 30 : 34} className="shadow-sm" />
      {!compact && (
        <div className="flex min-w-0 flex-col leading-none">
          <div className="flex items-center gap-1.5">
            <span
              className={cn(
                "font-bold text-[15px] tracking-[0.06em]",
                inverted ? "text-white" : "text-sidebar-foreground",
              )}
            >
              ARTEX
            </span>
            <span className="rounded bg-cyan-400/15 px-1.5 py-0.5 font-mono font-semibold text-[9px] text-cyan-300 tracking-wider ring-1 ring-cyan-400/25">
              AI
            </span>
          </div>
          {subtitle && (
            <span
              className={cn(
                "mt-1 truncate font-medium text-[10px] tracking-wide",
                inverted ? "text-slate-300/80" : "text-sidebar-foreground/60",
              )}
            >
              {subtitle}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
