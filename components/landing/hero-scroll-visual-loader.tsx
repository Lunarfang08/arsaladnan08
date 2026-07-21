"use client";

import dynamic from "next/dynamic";

export const HeroScrollVisual = dynamic(
  () => import("@/components/landing/hero-scroll-visual").then((m) => m.HeroScrollVisual),
  { ssr: false }
);
