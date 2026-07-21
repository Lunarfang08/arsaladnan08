"use client";

import dynamic from "next/dynamic";

export const PortfolioVisual = dynamic(
  () => import("@/components/landing/portfolio-visual").then((m) => m.PortfolioVisual),
  { ssr: false }
);
