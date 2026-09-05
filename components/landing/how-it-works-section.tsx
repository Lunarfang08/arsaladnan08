"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

const steps = [
  {
    number: "01",
    title: "Frontend",
    subtitle: "Developer",
    description:
      "Built responsive web applications with React, Next.js, and Flutter. Specialized in creating intuitive UIs and optimized performance across all devices.",
  },
  {
    number: "02",
    title: "Backend",
    subtitle: "Engineer",
    description:
      "Developed scalable APIs with FastAPI and Node.js. Designed robust database schemas with MongoDB and PostgreSQL, handling real-time operations and WebSocket integration.",
  },
  {
    number: "03",
    title: "AI & ML",
    subtitle: "Specialist",
    description:
      "Built intelligent systems using LLMs, LangChain, and LangGraph. Implemented RAG pipelines, autonomous agents, and prompt optimization for production deployments.",
  },
];

export function HowItWorksSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      gsap.from(".hiw-card", {
        opacity: 0,
        y: 28,
        duration: 0.75,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".hiw-grid",
          start: "top 88%",
          once: true,
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="how-it-works"
      ref={sectionRef}
      className="below-fold relative overflow-hidden bg-[oklch(0.09_0.01_260)] py-24 text-white lg:py-32"
    >
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden opacity-20">
        <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="none" viewBox="0 0 1200 800">
          <defs>
            <linearGradient id="dataFlowGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.7" />
              <stop offset="50%" stopColor="#67e8f9" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.35" />
            </linearGradient>
          </defs>
          <path d="M 0,200 Q 300,150 600,200 T 1200,200" stroke="url(#dataFlowGradient)" strokeWidth="2" fill="none" />
          <path d="M 0,400 L 600,400 L 1200,400" stroke="url(#dataFlowGradient)" strokeWidth="1.5" fill="none" opacity="0.4" />
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-[1400px] px-6 lg:px-12">
        <div className="relative mb-12 grid items-end gap-4 lg:mb-16 lg:grid-cols-2 lg:gap-12">
          <div className="overflow-hidden pb-0 lg:pb-32">
            <span className="mb-8 inline-flex items-center gap-3 font-mono text-sm text-white/40">
              <span className="h-px w-12 bg-white/20" />
              Experience
            </span>

            <h2 className="font-display text-6xl leading-[0.85] tracking-tight md:text-7xl lg:text-[128px]">
              <span className="block">Frontend.</span>
              <span className="block text-white/30">Backend.</span>
              <span className="block text-white/10">AI.</span>
            </h2>
          </div>

          <div className="relative h-[320px] overflow-hidden rounded-2xl border border-white/10 lg:h-[640px]">
            <img
              src="/code-architecture-visual.png"
              alt="AI Architecture Diagram showing LLM, Vector DB, API, and Application layers"
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[oklch(0.09_0.01_260)] via-transparent to-transparent" />
          </div>
        </div>

        <div className="hiw-grid grid gap-4 lg:grid-cols-3">
          {steps.map((step) => (
            <article
              key={step.number}
              className="hiw-card surface-card-dark p-8 lg:p-12"
            >
              <div className="mb-8 flex items-center gap-4">
                <span className="font-display text-4xl text-white/30">{step.number}</span>
                <div className="h-px flex-1 bg-white/10" />
              </div>

              <h3 className="mb-2 font-display text-3xl lg:text-4xl">{step.title}</h3>
              <span className="mb-6 block font-display text-xl text-white/40">{step.subtitle}</span>

              <p className="leading-relaxed text-white/60">{step.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
