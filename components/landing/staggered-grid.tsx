"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";
import { cn } from "@/lib/utils";

export interface BentoItem {
  id: number | string;
  title: string;
  subtitle: string;
  description: string;
  icon: ReactNode;
  content?: ReactNode;
  image?: string;
}

export interface StaggeredGridProps {
  items: { label: string; hint: string; icon: ReactNode }[];
  bentoItems: BentoItem[];
  centerText?: string;
  className?: string;
}

export function StaggeredGrid({
  items,
  bentoItems,
  centerText = "CRAFT",
  className,
}: StaggeredGridProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [activeBento, setActiveBento] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const gridFullRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  const splitText = (text: string) =>
    text.split("").map((char, i) => (
      <span
        key={`${char}-${i}`}
        className="char inline-block"
      >
        {char === " " ? "\u00A0" : char}
      </span>
    ));

  useEffect(() => {
    const id = requestAnimationFrame(() => setIsLoaded(true));
    return () => cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
    if (!isLoaded || prefersReducedMotion()) return;

    const triggers: ScrollTrigger[] = [];

    if (textRef.current) {
      const chars = textRef.current.querySelectorAll(".char");
      const tween = gsap.timeline({
        scrollTrigger: {
          trigger: textRef.current,
          start: "top bottom",
          end: "center center-=20%",
          scrub: 1,
        },
      }).from(chars, {
        ease: "sine.out",
        yPercent: 280,
        autoAlpha: 0,
        stagger: { each: 0.045, from: "center" },
      });
      if (tween.scrollTrigger) triggers.push(tween.scrollTrigger);
    }

    if (gridFullRef.current) {
      const gridFullItems = gridFullRef.current.querySelectorAll(".grid__item");
      const numColumns =
        getComputedStyle(gridFullRef.current)
          .getPropertyValue("grid-template-columns")
          .split(" ")
          .filter(Boolean).length || 7;
      const middleColumnIndex = Math.floor(numColumns / 2);
      const columns: Element[][] = Array.from({ length: numColumns }, () => []);

      gridFullItems.forEach((item) => {
        const colAttr = item.getAttribute("data-col");
        const columnIndex = colAttr !== null ? parseInt(colAttr, 10) : 0;
        if (columns[columnIndex]) columns[columnIndex].push(item);
      });

      columns.forEach((columnItems, columnIndex) => {
        if (!columnItems.length) return;
        const delayFactor = Math.abs(columnIndex - middleColumnIndex) * 0.18;
        const tween = gsap
          .timeline({
            scrollTrigger: {
              trigger: gridFullRef.current,
              start: "top bottom",
              end: "center center",
              scrub: 1.4,
            },
          })
          .from(columnItems, {
            yPercent: 380,
            autoAlpha: 0,
            delay: delayFactor,
            ease: "sine.out",
          });
        if (tween.scrollTrigger) triggers.push(tween.scrollTrigger);
      });

      const bentoContainer = gridFullRef.current.querySelector(".bento-container");
      if (bentoContainer) {
        const tween = gsap.timeline({
          scrollTrigger: {
            trigger: gridFullRef.current,
            start: "top top+=18%",
            end: "bottom center",
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });
        tween.to(
          bentoContainer,
          {
            y: () => window.innerHeight * 0.08,
            scale: 1.35,
            ease: "power2.out",
            force3D: true,
          },
          0
        );
        if (tween.scrollTrigger) triggers.push(tween.scrollTrigger);
      }
    }

    return () => triggers.forEach((st) => st.kill());
  }, [isLoaded]);

  const slotCount = 21;
  const mixedGridItems: Array<"CELL" | "BENTO_GROUP"> = Array.from(
    { length: slotCount },
    () => "CELL"
  );
  mixedGridItems[16] = "BENTO_GROUP";

  let cellIndex = 0;

  return (
    <div
      ref={rootRef}
      className={cn("relative w-full overflow-hidden", className)}
    >
      <section className="relative mt-[6vh] grid w-full place-items-center">
        <div
          ref={textRef}
          className="font-display flex uppercase leading-[0.75] text-white"
          style={{ fontSize: "clamp(3rem, 13vw, 9.5rem)" }}
        >
          {splitText(centerText)}
        </div>
      </section>

      <section className="relative grid w-full place-items-center">
        <div
          ref={gridFullRef}
          className="relative my-[8vh] grid aspect-[1.05] w-full max-w-none grid-cols-2 grid-rows-5 gap-3 p-3 sm:grid-cols-4 sm:gap-3 md:grid-cols-7 md:gap-4 md:p-4 lg:aspect-[1.15]"
        >
          {mixedGridItems.map((item, i) => {
            if (item === "BENTO_GROUP") {
              if (!bentoItems.length) return null;

              return (
                <div
                  key="bento-group"
                  data-col={2}
                  className="bento-container grid__item relative z-20 col-span-2 row-span-1 flex h-full w-full items-center justify-center gap-2 sm:col-span-2 md:col-span-3"
                >
                  {bentoItems.map((bentoItem, index) => {
                    const isActive = activeBento === index;
                    return (
                      <div
                        key={bentoItem.id}
                        className={cn(
                          "relative h-full cursor-pointer overflow-hidden rounded-2xl transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)]",
                          isActive
                            ? "border border-cyan-300/25 bg-white/[0.04] shadow-[0_24px_60px_-30px_rgba(34,211,238,0.45)]"
                            : "border border-white/[0.06] bg-[#070b10]"
                        )}
                        style={{ width: isActive ? "58%" : "21%" }}
                        onMouseEnter={() => setActiveBento(index)}
                        onClick={() => setActiveBento(index)}
                      >
                        <div
                          className={cn(
                            "absolute inset-0 z-10 flex flex-col transition-all duration-500",
                            isActive
                              ? "translate-y-0 opacity-100"
                              : "pointer-events-none translate-y-3 opacity-0"
                          )}
                        >
                          <div className="absolute inset-0 overflow-hidden bg-[#05090e]">
                            {bentoItem.image ? (
                              <>
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                  src={bentoItem.image}
                                  alt={bentoItem.title}
                                  className="absolute inset-0 h-full w-full object-cover opacity-80"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-black/20" />
                              </>
                            ) : (
                              <>
                                <div
                                  className="absolute inset-0"
                                  style={{
                                    background:
                                      "radial-gradient(ellipse at 50% 35%, rgba(103,232,249,0.18) 0%, transparent 55%), radial-gradient(ellipse at 70% 80%, rgba(167,139,250,0.12) 0%, transparent 50%), #05090e",
                                  }}
                                />
                                <div className="absolute inset-0 flex items-center justify-center pb-8">
                                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-300/20 bg-white/[0.04] text-cyan-200/90 shadow-[0_0_40px_-8px_rgba(103,232,249,0.55)] [&_svg]:h-7 [&_svg]:w-7">
                                    {bentoItem.icon}
                                  </div>
                                </div>
                                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                              </>
                            )}
                          </div>

                          <div className="absolute bottom-0 left-0 z-20 flex h-20 w-full items-end justify-between px-4 pb-4">
                            <div>
                              <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-cyan-200/55">
                                {bentoItem.subtitle}
                              </p>
                              <h3 className="mt-1 text-sm font-display tracking-tight text-white">
                                {bentoItem.title}
                              </h3>
                            </div>
                            <div className="text-cyan-200/80">{bentoItem.icon}</div>
                          </div>
                        </div>

                        <div
                          className={cn(
                            "absolute inset-0 flex flex-col items-center justify-center gap-2 transition-all duration-500",
                            isActive
                              ? "pointer-events-none scale-90 opacity-0"
                              : "scale-100 opacity-100"
                          )}
                        >
                          <div className="text-white/40">{bentoItem.icon}</div>
                          <span className="px-1 text-center font-mono text-[9px] uppercase tracking-[0.16em] text-white/35">
                            {bentoItem.title}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              );
            }

            if (i === 17 || i === 18) return null;

            const cell = items[cellIndex % items.length];
            cellIndex += 1;
            const col = i % 7;

            return (
              <figure
                key={`cell-${i}`}
                data-col={col}
                className="grid__item group relative z-10 m-0 cursor-default"
              >
                <div className="grid__item-img flex h-full w-full flex-col items-center justify-center gap-2 overflow-hidden rounded-xl border border-white/[0.07] bg-[#070b10] shadow-[inset_0_1px_0_rgba(255,255,255,0.03)] transition-all duration-500 group-hover:border-cyan-300/25 group-hover:bg-[#0a1218] group-hover:shadow-[0_20px_50px_-28px_rgba(34,211,238,0.35)]">
                  <div className="text-white/35 transition-colors duration-300 group-hover:text-cyan-200/80">
                    {cell.icon}
                  </div>
                  <div className="px-2 text-center">
                    <span className="block font-mono text-[9px] uppercase tracking-[0.14em] text-white/30 transition-colors group-hover:text-white/55">
                      {cell.hint}
                    </span>
                    <span className="mt-0.5 block text-[11px] font-medium tracking-tight text-white/70 transition-colors group-hover:text-white">
                      {cell.label}
                    </span>
                  </div>
                </div>
              </figure>
            );
          })}
        </div>
      </section>
    </div>
  );
}

export default StaggeredGrid;
