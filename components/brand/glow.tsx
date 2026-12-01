"use client";

import { useId, type SVGProps } from "react";
import { SYMBOL_FRAME } from "./logo-paths";

export function Glow(props: Omit<SVGProps<SVGSVGElement>, "children">) {
  const raw = useId();
  const id = (name: string) => `${raw.replace(/:/g, "")}-${name}`;
  const url = (name: string) => `url(#${id(name)})`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 120 120"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <defs>
        <filter id={id("bloom")} x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
        <filter id={id("shadow")} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
        <filter id={id("wall")} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="2.2" />
        </filter>
        <clipPath id={id("clip")}>
          <path d={SYMBOL_FRAME} />
        </clipPath>
        <linearGradient
          id={id("pill")}
          gradientUnits="userSpaceOnUse"
          x1="45"
          y1="45"
          x2="45"
          y2="75"
        >
          <stop offset="0" stopColor="#FFE1DE" />
          <stop offset=".35" stopColor="#FF6B66" />
          <stop offset="1" stopColor="#D03232" />
        </linearGradient>
        <linearGradient
          id={id("top")}
          gradientUnits="userSpaceOnUse"
          x1="0"
          y1="0"
          x2="0"
          y2="50"
        >
          <stop offset="0" stopColor="#fff" stopOpacity=".2" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <linearGradient
          id={id("body")}
          gradientUnits="userSpaceOnUse"
          x1="0"
          y1="0"
          x2="0"
          y2="120"
        >
          <stop offset="0" stopColor="#F3DADA" stopOpacity=".26" />
          <stop offset="1" stopColor="#F3DADA" stopOpacity=".07" />
        </linearGradient>
        <radialGradient
          id={id("light")}
          gradientUnits="userSpaceOnUse"
          cx="70"
          cy="60"
          r="56"
        >
          <stop offset="0" stopColor="#FF6B66" stopOpacity=".6" />
          <stop offset=".55" stopColor="#FF6B66" stopOpacity=".16" />
          <stop offset="1" stopColor="#FF6B66" stopOpacity="0" />
        </radialGradient>
        <radialGradient
          id={id("walls")}
          gradientUnits="userSpaceOnUse"
          cx="70"
          cy="60"
          r="48"
        >
          <stop offset=".25" stopColor="#FFE1DE" stopOpacity=".95" />
          <stop offset=".6" stopColor="#FF6B66" stopOpacity=".55" />
          <stop offset="1" stopColor="#FF6B66" stopOpacity="0" />
        </radialGradient>
        <radialGradient
          id={id("edge")}
          gradientUnits="userSpaceOnUse"
          cx="70"
          cy="60"
          r="95"
        >
          <stop offset=".2" stopColor="#FFE1DE" stopOpacity=".95" />
          <stop offset=".5" stopColor="#FF6B66" stopOpacity=".55" />
          <stop offset="1" stopColor="#fff" stopOpacity=".35" />
        </radialGradient>
      </defs>

      <g transform="translate(18 14) scale(.7)">
        <path
          d={SYMBOL_FRAME}
          transform="translate(0 8)"
          fill="#D03232"
          opacity=".3"
          filter={url("shadow")}
        />
        <path
          d={SYMBOL_FRAME}
          fill="#D03232"
          style={{ fillOpacity: "var(--obj-tint, 0)" }}
        />
        <path d={SYMBOL_FRAME} fill={url("body")} />
        <path d={SYMBOL_FRAME} fill={url("light")} />
        <g clipPath={url("clip")}>
          <path
            d={SYMBOL_FRAME}
            fill="none"
            stroke={url("walls")}
            strokeWidth="10"
            filter={url("wall")}
          />
        </g>
        <path d={SYMBOL_FRAME} fill={url("top")} />
        <path d={SYMBOL_FRAME} fill="none" stroke={url("edge")} strokeWidth="1.3" />
        <rect
          x="45"
          y="45"
          width="50"
          height="30"
          rx="15"
          fill="#FF6B66"
          opacity=".85"
          filter={url("bloom")}
        />
        <rect x="45" y="45" width="50" height="30" rx="15" fill={url("pill")} />
      </g>
    </svg>
  );
}
