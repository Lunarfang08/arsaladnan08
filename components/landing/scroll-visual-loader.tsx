"use client";

import dynamic from "next/dynamic";

export const ScrollVisual = dynamic(
  () => import("@/components/landing/scroll-visual").then((m) => m.ScrollVisual),
  { ssr: false }
);
