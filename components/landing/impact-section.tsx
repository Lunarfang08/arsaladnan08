"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

const metrics = [
  { value: 3, suffix: "+", label: "Years building AI & full-stack systems" },
  { value: 15, suffix: "+", label: "Production projects shipped" },
  { value: 60, suffix: "%", label: "Average API cost reduction" },
  { value: 35, suffix: "%", label: "Faster deployment cycles" },
];

export function ImpactSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      gsap.from(".impact-header", {
        opacity: 0,
        y: 32,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: { trigger: ".impact-header", start: "top 88%", once: true },
      });

      gsap.utils.toArray<HTMLElement>(".impact-card").forEach((card, i) => {
        gsap.from(card, {
          opacity: 0,
          y: 28,
          duration: 0.75,
          delay: i * 0.06,
          ease: "power3.out",
          scrollTrigger: { trigger: card, start: "top 90%", once: true },
        });
      });

      sectionRef.current?.querySelectorAll(".impact-value").forEach((el) => {
        const target = Number(el.getAttribute("data-value"));
        const suffix = el.getAttribute("data-suffix") || "";
        if (!target) return;

        const obj = { value: 0 };
        gsap.to(obj, {
          value: target,
          duration: 1.4,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 92%", once: true },
          onUpdate: () => {
            (el as HTMLElement).textContent = Math.floor(obj.value) + suffix;
          },
        });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section id="impact" ref={sectionRef} className="below-fold relative py-20 lg:py-28 px-6 lg:px-12">
      <div className="max-w-[1400px] mx-auto">
        <div className="impact-header mb-12 lg:mb-16">
          <span className="inline-flex items-center gap-3 text-sm font-mono text-foreground/60 mb-6">
            <span className="h-px w-8 bg-foreground/30" />
            Impact
          </span>
          <h2 className="text-4xl lg:text-5xl font-display tracking-tight text-foreground">
            Results that scale
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
          {metrics.map((metric) => (
            <article key={metric.label} className="impact-card surface-card p-6 lg:p-8">
              <span
                className="impact-value block text-4xl lg:text-5xl font-display text-foreground mb-3"
                data-value={metric.value}
                data-suffix={metric.suffix}
              >
                {metric.value}
                {metric.suffix}
              </span>
              <p className="text-sm text-foreground/55 leading-relaxed">{metric.label}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
