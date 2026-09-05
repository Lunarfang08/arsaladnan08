"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";

const experiences = [
  {
    year: "2026",
    current: true,
    title: "AI Engineer",
    company: "Intercraft Pvt Ltd",
    location: "Rawalpindi, Pakistan",
    highlights: [
      "Designed intelligent error-detection agents using LangGraph and LLMs",
      "Architected multi-phase QA pipelines (PRE-QA, BUILD-QA, RUNTIME-QA)",
      "Built production-grade REST APIs with FastAPI and async operations",
      "Reduced API costs by 60% via Anthropic prompt caching",
      "Accelerated deployment time by 35% using concurrent processing",
    ],
  },
  {
    year: "2024-2025",
    title: "Software Engineer",
    company: "Egeeks Global",
    location: "Rawalpindi & Islamabad, Pakistan",
    highlights: [
      "Developed full-stack web applications using Python, JavaScript, and TensorFlow",
      "Designed and implemented AI-driven applications for business efficiency",
      "Led REST API design and cloud deployment pipelines",
      "Analyzed 100+ market data reports, improving sales by 15%",
      "Enhanced reporting efficiency by 25% through data visualization",
    ],
  },
  {
    year: "2023-2024",
    title: "Front-End & Junior Developer (Internships)",
    company: "Internee.pk & The Worx",
    location: "Islamabad, Pakistan",
    highlights: [
      "Increased app performance by 30% with Flutter best practices",
      "Improved website load speed by 40% through optimization",
      "Built dynamic UIs with React.js and responsive design",
      "Applied modern web development techniques",
      "Completed internships while pursuing CS degree",
    ],
  },
];

export function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<SVGLineElement>(null);

  useGSAP(() => {
    if (prefersReducedMotion()) return;

    // Step 7a: timeline SVG line draws itself via stroke-dashoffset scrubbed to scroll
    const lineEl = lineRef.current;
    if (lineEl) {
      const length = lineEl.getTotalLength?.() ?? 600;
      gsap.set(lineEl, { strokeDasharray: length, strokeDashoffset: length });
      gsap.to(lineEl, {
        strokeDashoffset: 0,
        ease: "none",
        scrollTrigger: {
          trigger: ".exp-timeline",
          start: "top 70%",
          end: "bottom 30%",
          scrub: 1,
        },
      });
    }

    // Step 7b: each entry slides in from alternating sides with rotateY
    const entries = document.querySelectorAll<HTMLElement>(".exp-entry");
    entries.forEach((entry, i) => {
      const fromLeft = i % 2 === 0;
      gsap.from(entry, {
        opacity: 0,
        y: 36,
        x: fromLeft ? -32 : 32,
        immediateRender: false,
        duration: 0.85,
        ease: "power3.out",
        scrollTrigger: {
          trigger: entry,
          start: "top 85%",
          toggleActions: "play none none none",
          once: true,
        },
      });
    });

    // Education block fade-up
    gsap.from(".exp-education", {
      opacity: 0,
      y: 40,
      duration: 0.9,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".exp-education",
        start: "top 85%",
        toggleActions: "play none none none",
      },
    });
  }, { scope: sectionRef });

  return (
    <section id="experience" ref={sectionRef} className="below-fold relative scroll-mt-24 py-20 lg:py-32 px-6 lg:px-12 bg-background overflow-hidden">
      <div className="max-w-[1400px] mx-auto">
        {/* Background */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <svg className="absolute inset-0 w-full h-full opacity-20" preserveAspectRatio="none" viewBox="0 0 1200 800">
            <defs>
              <linearGradient id="timelineGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.6" />
                <stop offset="50%" stopColor="#ec4899" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.2" />
              </linearGradient>
            </defs>
            <line x1="100" y1="0" x2="100" y2="800" stroke="url(#timelineGradient)" strokeWidth="2" opacity="0.6" />
            <circle cx="100" cy="150" r="8" fill="#f59e0b" opacity="0.6">
              <animate attributeName="r" values="8;12;8" dur="2s" repeatCount="indefinite" />
            </circle>
            <circle cx="100" cy="400" r="8" fill="#ec4899" opacity="0.6">
              <animate attributeName="r" values="8;12;8" dur="2.5s" repeatCount="indefinite" />
            </circle>
            <circle cx="100" cy="650" r="8" fill="#8b5cf6" opacity="0.6">
              <animate attributeName="r" values="8;12;8" dur="3s" repeatCount="indefinite" />
            </circle>
          </svg>
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl" />
          <div className="absolute top-1/2 -left-20 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
        </div>

        <div className="relative z-10">
          {/* Header */}
          <div className="mb-16">
            <span className="exp-eyebrow inline-flex items-center gap-3 text-sm font-mono text-foreground/60 mb-6 block">
              <span className="w-8 h-px bg-foreground/30" />
              Professional Journey
            </span>
            <h2 className="exp-title text-4xl lg:text-6xl font-display tracking-tight text-foreground">
              Experience &amp; Timeline
            </h2>
          </div>

          {/* Timeline */}
          <div className="exp-timeline relative">
            {/* Animated vertical line (SVG so we can scrub stroke-dashoffset) */}
            <svg
              className="hidden lg:block absolute left-0 top-0 h-full overflow-visible"
              width="2"
              style={{ top: 0, bottom: 0 }}
            >
              <line
                ref={lineRef}
                x1="1"
                y1="0"
                x2="1"
                y2="99999"
                stroke="hsl(var(--foreground) / 0.15)"
                strokeWidth="2"
              />
            </svg>

            <div className="space-y-12 lg:space-y-16">
              {experiences.map((exp, index) => (
                <div
                  key={`${exp.year}-${exp.company}`}
                  className="exp-entry relative pl-0 lg:pl-16"
                >
                  {/* Timeline dot */}
                  <div className="hidden lg:block absolute -left-[13px] top-6 w-6 h-6 rounded-full bg-primary border-4 border-background" />

                  {/* Content card */}
                  <div className="p-6 lg:p-8 surface-card">
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-4">
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-sm font-mono text-foreground/60">{exp.year}</span>
                          {exp.current && (
                            <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-primary/20 text-primary text-xs font-medium">
                              Current
                            </span>
                          )}
                        </div>
                        <h3 className="text-2xl font-display text-foreground mb-1">{exp.title}</h3>
                        <p className="text-lg text-foreground/70">
                          {exp.company} • {exp.location}
                        </p>
                      </div>
                    </div>

                    <ul className="space-y-2 mt-4 pt-4 border-t border-foreground/10">
                      {exp.highlights.map((highlight) => (
                        <li key={highlight} className="flex items-start gap-3 text-foreground/70">
                          <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-primary mt-2" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div className="exp-education mt-16 pt-16 border-t border-foreground/10">
            <div className="flex flex-col lg:flex-row gap-8">
              <div className="flex-1">
                <h3 className="text-xl font-display text-foreground mb-2">Education</h3>
                <p className="text-lg text-foreground/70 mb-1">Bachelor of Science in Computer Science</p>
                <p className="text-foreground/60">Bahria University, Islamabad • Aug 2020 - Aug 2024</p>
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-display text-foreground mb-2">Certifications</h3>
                <ul className="space-y-2 text-foreground/70">
                  <li>• AWS Cloud Architecting &amp; Developing</li>
                  <li>• Introduction to Generative AI (Google)</li>
                  <li>• Front-End Development (Meta / Coursera)</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
