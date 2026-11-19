"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/projects";



export function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  // Step 5: cards scroll in scaled-down + rotateX, un-rotate to center viewport
  useGSAP(() => {
    if (prefersReducedMotion()) return;

    gsap.from(".projects-header", {
      opacity: 0,
      y: 36,
      duration: 0.9,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".projects-header",
        start: "top 88%",
        toggleActions: "play none none none",
        once: true,
      },
    });

    gsap.from(".projects-header-line", {
      scaleX: 0,
      opacity: 0,
      duration: 0.9,
      ease: "power3.inOut",
      transformOrigin: "left center",
      scrollTrigger: {
        trigger: ".projects-header",
        start: "top 85%",
        toggleActions: "play none none none",
        once: true,
      },
    });

    ScrollTrigger.batch(".project-card", {
      interval: 0.06,
      start: "top 90%",
      onEnter: (batch) => {
        gsap.fromTo(
          batch,
          { opacity: 0.4, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.05,
            ease: "power3.out",
            overwrite: true,
          }
        );
      },
      once: true,
    });
  }, { scope: sectionRef });

  return (
    <section id="projects" ref={sectionRef} className="below-fold relative scroll-mt-24 py-20 lg:py-32 px-6 lg:px-12 bg-background overflow-hidden">
      <div className="max-w-[1400px] mx-auto">
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <div
            className="absolute -top-40 -right-40 h-80 w-80 rounded-full opacity-50"
            style={{ background: "radial-gradient(circle, rgba(255,255,255,0.08) 0%, transparent 70%)" }}
          />
          <div
            className="absolute top-1/2 -left-20 h-96 w-96 rounded-full opacity-40"
            style={{ background: "radial-gradient(circle, rgba(14,165,233,0.1) 0%, transparent 70%)" }}
          />
        </div>

        <div className="relative z-10">
          {/* Header */}
          <div className="projects-header mb-16">
            <div className="mb-6">
              <span className="inline-flex items-center gap-3 text-sm font-mono text-foreground/60">
                <span className="projects-header-line block h-px w-8 bg-foreground/30" />
                Featured Work
              </span>
            </div>
            <h2 className="text-4xl lg:text-6xl font-display tracking-tight text-foreground">
              Projects &amp; Deployments
            </h2>
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {projects.map((project) => (
              <a
                key={project.title}
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="project-card group relative flex flex-col h-full p-6 lg:p-8 surface-card overflow-hidden"
              >
                {/* Parallax gradient background (acts as thumbnail) */}
                <div
                  className="project-card-bg absolute inset-0 opacity-0 group-hover:opacity-10 bg-gradient-to-br from-primary to-primary/50 transition-opacity duration-500 pointer-events-none"
                />

                {/* Content */}
                <div className="relative z-10 flex flex-col h-full">
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <h3 className="text-xl lg:text-2xl font-display text-foreground group-hover:text-primary transition-colors duration-300 flex-1">
                      {project.title}
                    </h3>
                    <ArrowUpRight className="w-5 h-5 text-foreground/50 group-hover:text-primary group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300 flex-shrink-0" />
                  </div>

                  <p className="text-sm text-foreground/60 mb-6 flex-grow">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 pt-4 border-t border-foreground/10">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="surface-chip inline-block text-xs px-3 py-1 text-foreground/70"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
