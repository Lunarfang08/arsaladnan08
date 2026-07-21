"use client";

import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function CtaSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 50, y: 50 });

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      gsap.from(".cta-card", {
        opacity: 0,
        y: 40,
        scale: 0.98,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".cta-card",
          start: "top 85%",
          once: true,
        },
      });

      gsap.from(".cta-headline", {
        clipPath: "inset(0 0 100% 0)",
        y: 40,
        opacity: 0,
        duration: 1,
        ease: "power4.inOut",
        scrollTrigger: {
          trigger: ".cta-headline",
          start: "top 88%",
          once: true,
        },
        onComplete: () => gsap.set(".cta-headline", { clearProps: "clipPath" }),
      });

      gsap.from(".cta-actions > *", {
        opacity: 0,
        y: 24,
        stagger: 0.12,
        duration: 0.7,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".cta-actions",
          start: "top 90%",
          once: true,
        },
      });
    },
    { scope: sectionRef }
  );

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePosition({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  return (
    <section id="cta" ref={sectionRef} className="relative overflow-hidden py-24 lg:py-32">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-12">
        <div
          ref={cardRef}
          className="cta-card relative surface-card rounded-2xl overflow-hidden"
          onMouseMove={handleMouseMove}
        >
          <div
            className="pointer-events-none absolute inset-0 opacity-20 transition-opacity duration-300"
            style={{
              background: `radial-gradient(600px circle at ${mousePosition.x}% ${mousePosition.y}%, rgba(103,232,249,0.18), transparent 45%)`,
            }}
          />

          <div className="relative z-10 px-8 py-16 lg:px-16 lg:py-24">
            <div className="flex flex-col items-center justify-between gap-12 lg:flex-row">
              <div className="flex-1">
                <h2 className="cta-headline mb-8 font-display text-6xl leading-[0.95] tracking-tight md:text-7xl lg:text-[72px]">
                  Let&apos;s work
                  <br />
                  together
                </h2>

                <p className="mb-12 max-w-xl text-xl leading-relaxed text-muted-foreground">
                  Whether you need an AI-powered solution, full-stack development, or optimization expertise, I&apos;m ready to collaborate on your next project.
                </p>

                <div className="cta-actions flex flex-col items-start gap-4 sm:flex-row">
                  <Button
                    size="lg"
                    className="group h-14 rounded-full bg-foreground px-8 text-base text-background hover:bg-foreground/90"
                    onClick={() => (window.location.href = "mailto:arsaladnan07@gmail.com")}
                  >
                    Start a conversation
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="h-14 rounded-full border-foreground/20 px-8 text-base hover:bg-foreground/5"
                    onClick={() => window.open("https://linkedin.com/in/arsaladnan", "_blank")}
                  >
                    Connect on LinkedIn
                  </Button>
                </div>

                <p className="mt-8 font-mono text-sm text-muted-foreground">
                  arsaladnan07@gmail.com | +92 321 520 0906
                </p>
              </div>

              <div className="-mr-16 hidden h-[650px] w-[600px] items-end justify-center lg:flex">
                <svg viewBox="0 0 400 500" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
                  <defs>
                    <linearGradient id="connectionGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.9" />
                      <stop offset="50%" stopColor="#67e8f9" stopOpacity="0.7" />
                      <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.55" />
                    </linearGradient>
                  </defs>

                  <g>
                    <circle cx="80" cy="250" r="35" fill="#0ea5e9" opacity="0.2">
                      <animate attributeName="r" values="35;45;35" dur="3s" repeatCount="indefinite" />
                    </circle>
                    <circle cx="80" cy="250" r="25" fill="none" stroke="#67e8f9" strokeWidth="2" opacity="0.8" />
                    <circle cx="80" cy="250" r="8" fill="#67e8f9" />

                    <path d="M 120,250 Q 200,100 280,250" stroke="url(#connectionGradient)" strokeWidth="3" fill="none" opacity="0.6">
                      <animate attributeName="stroke-dasharray" values="0,500;500,0" dur="4s" repeatCount="indefinite" />
                    </path>

                    <path d="M 110,200 Q 200,150 290,200" stroke="#67e8f9" strokeWidth="1.5" fill="none" opacity="0.3" />
                    <path d="M 110,300 Q 200,350 290,300" stroke="#8b5cf6" strokeWidth="1.5" fill="none" opacity="0.3" />

                    <circle cx="320" cy="250" r="35" fill="#8b5cf6" opacity="0.2">
                      <animate attributeName="r" values="35;45;35" dur="3s" repeatCount="indefinite" />
                    </circle>
                    <circle cx="320" cy="250" r="25" fill="none" stroke="#8b5cf6" strokeWidth="2" opacity="0.8" />
                    <circle cx="320" cy="250" r="8" fill="#a78bfa" />
                  </g>

                  <g>
                    <circle cx="140" cy="240" r="3" fill="#67e8f9" opacity="0.8">
                      <animate attributeName="cx" values="140;200;280" dur="2s" repeatCount="indefinite" />
                      <animate attributeName="cy" values="240;150;240" dur="2s" repeatCount="indefinite" />
                      <animate attributeName="opacity" values="0;0.8;0" dur="2s" repeatCount="indefinite" />
                    </circle>
                    <circle cx="160" cy="245" r="3" fill="#0ea5e9" opacity="0.6">
                      <animate attributeName="cx" values="160;210;290" dur="2.5s" repeatCount="indefinite" />
                      <animate attributeName="cy" values="245;160;245" dur="2.5s" repeatCount="indefinite" />
                      <animate attributeName="opacity" values="0;0.6;0" dur="2.5s" repeatCount="indefinite" />
                    </circle>
                    <circle cx="180" cy="250" r="3" fill="#8b5cf6" opacity="0.7">
                      <animate attributeName="cx" values="180;220;300" dur="2.2s" repeatCount="indefinite" />
                      <animate attributeName="cy" values="250;140;250" dur="2.2s" repeatCount="indefinite" />
                      <animate attributeName="opacity" values="0;0.7;0" dur="2.2s" repeatCount="indefinite" />
                    </circle>
                  </g>
                </svg>
              </div>
            </div>
          </div>

          <div className="absolute right-0 top-0 h-32 w-32 border-b border-l border-foreground/10" />
          <div className="absolute bottom-0 left-0 h-32 w-32 border-r border-t border-foreground/10" />
        </div>
      </div>
    </section>
  );
}
