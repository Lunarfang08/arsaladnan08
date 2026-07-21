"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";

const skillsData = [
  {
    category: "AI & ML",
    skills: ["LangChain", "LangGraph", "OpenAI API", "Anthropic API", "Ollama", "TensorFlow", "PyTorch", "RAG", "FAISS", "Prompt Engineering", "Agentic Systems"],
  },
  {
    category: "Backend",
    skills: ["Python", "FastAPI", "Node.js", "Express.js", "REST API Design", "WebSocket", "Flask", "Gunicorn", "Nginx"],
  },
  {
    category: "Frontend",
    skills: ["React.js", "Next.js", "TypeScript", "JavaScript", "HTML5", "CSS3", "Tailwind CSS", "Flutter"],
  },
  {
    category: "Databases",
    skills: ["MongoDB", "MongoDB Atlas", "SQL", "Mongoose", "PostgreSQL"],
  },
  {
    category: "DevOps & Cloud",
    skills: ["Docker", "Docker Compose", "AWS", "Vercel", "CloudFlare Tunnel", "SSL/TLS", "Ngrok"],
  },
  {
    category: "Languages",
    skills: ["Python", "JavaScript", "TypeScript", "C++", "C#", "SQL"],
  },
];

export function SkillsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  // Step 4: staggered 3D flip-up on scroll using ScrollTrigger.batch()
  useGSAP(() => {
    if (prefersReducedMotion()) return;

    gsap.set(".skill-card", { opacity: 0, y: 32 });

    ScrollTrigger.batch(".skill-card", {
      interval: 0.08,
      start: "top 88%",
      once: true,
      onEnter: (batch) => {
        gsap.to(batch, {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.08,
          ease: "power3.out",
          overwrite: true,
        });
      },
    });

    gsap.from(".skills-header", {
      opacity: 0,
      x: -40,
      filter: "blur(8px)",
      duration: 1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".skills-header",
        start: "top 88%",
        toggleActions: "play none none none",
        once: true,
      },
      onComplete: () => gsap.set(".skills-header", { clearProps: "filter" }),
    });

    gsap.from(".skills-title", {
      clipPath: "inset(0 100% 0 0)",
      opacity: 0,
      duration: 1.2,
      ease: "power4.inOut",
      scrollTrigger: {
        trigger: ".skills-title",
        start: "top 88%",
        toggleActions: "play none none none",
        once: true,
      },
      onComplete: () => gsap.set(".skills-title", { clearProps: "clipPath" }),
    });
  }, { scope: sectionRef });

  // Step 4 optional: tilt-on-hover following cursor
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion()) return;
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) / (rect.width / 2);   // -1 to 1
    const dy = (e.clientY - cy) / (rect.height / 2);  // -1 to 1
    gsap.to(card, {
      rotateY: dx * 4,
      rotateX: -dy * 3,
      scale: 1.015,
      duration: 0.45,
      ease: "power2.out",
      transformPerspective: 900,
      transformOrigin: "center center",
    });
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion()) return;
    gsap.to(e.currentTarget, {
      rotateY: 0,
      rotateX: 0,
      scale: 1,
      duration: 0.5,
      ease: "power3.out",
    });
  };

  return (
    <section id="skills" ref={sectionRef} className="relative scroll-mt-24 py-20 lg:py-32 px-6 lg:px-12 bg-foreground/5 overflow-hidden">
      <div className="max-w-[1400px] mx-auto">
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <div
            className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full opacity-40"
            style={{ background: "radial-gradient(circle, rgba(16,185,129,0.2) 0%, transparent 70%)" }}
          />
          <div
            className="absolute top-1/4 -right-20 h-96 w-96 rounded-full opacity-40"
            style={{ background: "radial-gradient(circle, rgba(6,182,212,0.18) 0%, transparent 70%)" }}
          />
        </div>

        <div className="relative z-10">
          {/* Header */}
          <div className="mb-16">
            <div className="skills-header mb-6">
              <span className="inline-flex items-center gap-3 text-sm font-mono text-foreground/60">
                <span className="w-8 h-px bg-foreground/30" />
                Technical Expertise
              </span>
            </div>
            <h2 className="skills-title text-4xl lg:text-6xl font-display tracking-tight text-foreground">
              Skills &amp; Technologies
            </h2>
          </div>

          {/* Skills Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {skillsData.map((category) => (
              <div
                key={category.category}
                className="skill-card flex flex-col p-8 surface-card"
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
              >
                <h3 className="text-xl font-display text-foreground mb-6 pb-4 border-b border-foreground/10">
                  {category.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="surface-chip inline-flex items-center px-4 py-2 text-foreground/80 text-sm cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
