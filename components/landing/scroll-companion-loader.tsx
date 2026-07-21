"use client";

import dynamic from "next/dynamic";

export const ScrollCompanion = dynamic(
  () => import("@/components/landing/scroll-companion").then((m) => m.ScrollCompanion),
  { ssr: false }
);
