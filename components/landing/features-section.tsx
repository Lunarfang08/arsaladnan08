"use client";

import { useRef, useState, useEffect } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

const features = [
  {
    number: "01",
    title: "AI-Powered Solutions",
    description: "I specialize in designing intelligent systems using LLMs, LangChain, and LangGraph. From autonomous agents to RAG-based applications, I transform complex problems into elegant, scalable solutions.",
    stats: { value: "60%", label: "API cost reduction" },
  },
  {
    number: "02",
    title: "Full-Stack Development",
    description: "Expert in the modern web stack—building robust backends with FastAPI and Node.js, responsive frontends with React and Next.js, and scalable databases with MongoDB and PostgreSQL.",
    stats: { value: "15+", label: "production projects" },
  },
  {
    number: "03",
    title: "Cloud & DevOps",
    description: "Experienced with AWS, Docker, and cloud deployment pipelines. I architect containerized microservices, optimize infrastructure costs, and ensure seamless CI/CD workflows.",
    stats: { value: "35%", label: "deployment faster" },
  },
  {
    number: "04",
    title: "Performance Optimization",
    description: "Driven by results. I've accelerated deployments by 35%, reduced LLM costs by 60%, improved website speed by 40%, and boosted app performance by 30% through strategic optimization.",
    stats: { value: "30%", label: "avg improvement" },
  },
];

// Floating dot particles — cached size, pause when offscreen
function ParticleVisualization() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const frameRef = useRef(0);
  const mouseRef = useRef({ x: 0.5, y: 0.5 });
  const sizeRef = useRef({ w: 1, h: 1, dpr: 1 });
  const visibleRef = useRef(true);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      sizeRef.current = { w: rect.width, h: rect.height, dpr };
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const handleMouseMove = (e: MouseEvent) => {
      const { w, h } = sizeRef.current;
      if (!w || !h) return;
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = {
        x: (e.clientX - rect.left) / rect.width,
        y: (e.clientY - rect.top) / rect.height,
      };
    };
    canvas.addEventListener("mousemove", handleMouseMove, { passive: true });

    const COUNT = 32;
    const particles = Array.from({ length: COUNT }, (_, i) => {
      const seed = i * 1.618;
      return {
        bx: (seed * 127.1) % 1,
        by: (seed * 311.7) % 1,
        phase: seed * Math.PI * 2,
        speed: 0.4 + (seed % 0.4),
        radius: 1.2 + (seed % 2.2),
      };
    });

    let time = 0;
    const render = () => {
      if (!visibleRef.current) {
        frameRef.current = 0;
        return;
      }

      const { w, h } = sizeRef.current;
      ctx.clearRect(0, 0, w, h);

      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const flowX = Math.sin(time * p.speed * 0.4 + p.phase) * 38;
        const flowY = Math.cos(time * p.speed * 0.3 + p.phase * 0.7) * 24;

        const bx = p.bx * w;
        const by = p.by * h;
        const dx = p.bx - mx;
        const dy = p.by - my;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const influence = Math.max(0, 1 - dist * 2.8);

        const x = bx + flowX + influence * Math.cos(time + p.phase) * 36;
        const y = by + flowY + influence * Math.sin(time + p.phase) * 36;

        const pulse = Math.sin(time * p.speed + p.phase) * 0.5 + 0.5;
        const alpha = 0.08 + pulse * 0.18 + influence * 0.3;

        ctx.beginPath();
        ctx.arc(x, y, p.radius + pulse * 0.8, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
        ctx.fill();
      }

      time += 0.016;
      frameRef.current = requestAnimationFrame(render);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        visibleRef.current = entry.isIntersecting;
        if (entry.isIntersecting && !frameRef.current) {
          frameRef.current = requestAnimationFrame(render);
        }
      },
      { threshold: 0.05 }
    );
    io.observe(canvas);

    frameRef.current = requestAnimationFrame(render);

    return () => {
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("mousemove", handleMouseMove);
      io.disconnect();
      cancelAnimationFrame(frameRef.current);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-auto"
      style={{ width: "100%", height: "100%" }}
    />
  );
}

export function FeaturesSection() {
  const [activeFeature, setActiveFeature] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);

  // Step 6: clip-path mask wipe + Y-translate on each text line, triggered on scroll
  useGSAP(() => {
    if (prefersReducedMotion()) return;

    // Eyebrow + desc paragraph fade-up
    gsap.from(".features-eyebrow", {
      opacity: 0,
      y: 24,
      duration: 0.8,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".features-eyebrow",
        start: "top 88%",
        toggleActions: "play none none none",
      },
    });

    gsap.from(".features-desc", {
      opacity: 0,
      y: 24,
      duration: 0.9,
      delay: 0.15,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".features-desc",
        start: "top 88%",
        toggleActions: "play none none none",
      },
    });

    // Headline lines: clip-path mask wipe from bottom + slight Y
    const headlineLines = document.querySelectorAll(".features-headline-line");
    headlineLines.forEach((line, i) => {
      gsap.from(line, {
        clipPath: "inset(0 0 100% 0)",
        y: 40,
        opacity: 0,
        duration: 1,
        delay: i * 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: line,
          start: "top 90%",
          toggleActions: "play none none none",
        },
      });
    });

    // Feature card entrance
    gsap.from(".features-card", {
      opacity: 0,
      y: 60,
      scale: 0.96,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".features-card",
        start: "top 85%",
        toggleActions: "play none none none",
      },
    });
  }, { scope: sectionRef });

  return (
    <section
      id="features"
      ref={sectionRef}
      className="relative scroll-mt-24 py-24 lg:py-32 overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="relative mb-24 lg:mb-32">
          <div className="grid lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7">
              <span className="features-eyebrow inline-flex items-center gap-3 text-sm font-mono text-muted-foreground mb-6">
                <span className="w-12 h-px bg-foreground/30" />
                About Me
              </span>
              <h2 className="text-6xl md:text-7xl lg:text-[128px] font-display tracking-tight leading-[0.9]">
                <span className="features-headline-line block" style={{ clipPath: "inset(0 0 0% 0)" }}>Specialist in</span>
                <span className="features-headline-line block text-muted-foreground" style={{ clipPath: "inset(0 0 0% 0)" }}>AI &amp; Full-Stack.</span>
              </h2>
            </div>
            <div className="lg:col-span-5 lg:pb-4">
              <p className="features-desc text-xl text-muted-foreground leading-relaxed">
                With 3+ years building intelligent systems and scalable applications. I transform complex challenges into elegant solutions using cutting-edge AI and full-stack technologies.
              </p>
            </div>
          </div>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid lg:grid-cols-12 gap-4 lg:gap-6">
          {/* Large feature card */}
          <div
            className="features-card lg:col-span-12 relative surface-card bg-black min-h-[500px] overflow-hidden group flex"
            onMouseEnter={() => setActiveFeature(0)}
          >
            {/* Left: text content */}
            <div className="relative flex-1 p-8 lg:p-12 bg-black">
              <ParticleVisualization />
              <div className="relative z-10">
                <span className="font-mono text-sm text-muted-foreground">{features[0].number}</span>
                <h3 className="text-3xl lg:text-4xl font-display mt-4 mb-6 group-hover:translate-x-2 transition-transform duration-500">
                  {features[0].title}
                </h3>
                <p className="text-lg text-muted-foreground leading-relaxed max-w-md mb-8">
                  {features[0].description}
                </p>
                <div>
                  <span className="text-5xl lg:text-6xl font-display">{features[0].stats.value}</span>
                  <span className="block text-sm text-muted-foreground font-mono mt-2">{features[0].stats.label}</span>
                </div>
              </div>
            </div>

            {/* Right: Tech AI visualization instead of image */}
            <div className="hidden lg:block relative w-[42%] shrink-0 overflow-hidden bg-gradient-to-br from-slate-900 to-black">
              {/* AI Algorithm Visualization */}
              <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice">
                <defs>
                  <linearGradient id="aiGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#0ea5e9" stopOpacity="1" />
                    <stop offset="50%" stopColor="#06b6d4" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.6" />
                  </linearGradient>
                </defs>

                {/* Background grid */}
                <g opacity="0.1">
                  <line x1="0" y1="50" x2="400" y2="50" stroke="#0ea5e9" strokeWidth="1" />
                  <line x1="0" y1="100" x2="400" y2="100" stroke="#0ea5e9" strokeWidth="1" />
                  <line x1="0" y1="150" x2="400" y2="150" stroke="#0ea5e9" strokeWidth="1" />
                  <line x1="0" y1="200" x2="400" y2="200" stroke="#0ea5e9" strokeWidth="1" />
                  <line x1="0" y1="250" x2="400" y2="250" stroke="#0ea5e9" strokeWidth="1" />
                  <line x1="0" y1="300" x2="400" y2="300" stroke="#0ea5e9" strokeWidth="1" />
                  <line x1="0" y1="350" x2="400" y2="350" stroke="#0ea5e9" strokeWidth="1" />
                  <line x1="0" y1="400" x2="400" y2="400" stroke="#0ea5e9" strokeWidth="1" />
                  <line x1="50" y1="0" x2="50" y2="500" stroke="#0ea5e9" strokeWidth="1" />
                  <line x1="100" y1="0" x2="100" y2="500" stroke="#0ea5e9" strokeWidth="1" />
                  <line x1="150" y1="0" x2="150" y2="500" stroke="#0ea5e9" strokeWidth="1" />
                  <line x1="200" y1="0" x2="200" y2="500" stroke="#0ea5e9" strokeWidth="1" />
                  <line x1="250" y1="0" x2="250" y2="500" stroke="#0ea5e9" strokeWidth="1" />
                  <line x1="300" y1="0" x2="300" y2="500" stroke="#0ea5e9" strokeWidth="1" />
                  <line x1="350" y1="0" x2="350" y2="500" stroke="#0ea5e9" strokeWidth="1" />
                </g>

                {/* Central node network */}
                <circle cx="200" cy="250" r="40" fill="url(#aiGradient)" opacity="0.3">
                  <animate attributeName="r" values="40;50;40" dur="3s" repeatCount="indefinite" />
                </circle>
                <circle cx="200" cy="250" r="30" fill="none" stroke="url(#aiGradient)" strokeWidth="2" opacity="0.6">
                  <animate attributeName="r" values="30;45;30" dur="4s" repeatCount="indefinite" />
                </circle>

                {/* Connecting nodes - top */}
                <line x1="200" y1="250" x2="100" y2="100" stroke="url(#aiGradient)" strokeWidth="1.5" opacity="0.4" />
                <circle cx="100" cy="100" r="6" fill="#0ea5e9" opacity="0.7">
                  <animate attributeName="r" values="6;10;6" dur="2s" repeatCount="indefinite" />
                </circle>

                <line x1="200" y1="250" x2="300" y2="100" stroke="url(#aiGradient)" strokeWidth="1.5" opacity="0.4" />
                <circle cx="300" cy="100" r="6" fill="#06b6d4" opacity="0.7">
                  <animate attributeName="r" values="6;10;6" dur="2.3s" repeatCount="indefinite" />
                </circle>

                {/* Connecting nodes - bottom */}
                <line x1="200" y1="250" x2="100" y2="400" stroke="url(#aiGradient)" strokeWidth="1.5" opacity="0.4" />
                <circle cx="100" cy="400" r="6" fill="#8b5cf6" opacity="0.7">
                  <animate attributeName="r" values="6;10;6" dur="2.5s" repeatCount="indefinite" />
                </circle>

                <line x1="200" y1="250" x2="300" y2="400" stroke="url(#aiGradient)" strokeWidth="1.5" opacity="0.4" />
                <circle cx="300" cy="400" r="6" fill="#0ea5e9" opacity="0.7">
                  <animate attributeName="r" values="6;10;6" dur="2.1s" repeatCount="indefinite" />
                </circle>

                {/* Side nodes */}
                <line x1="200" y1="250" x2="50" y2="250" stroke="url(#aiGradient)" strokeWidth="1.5" opacity="0.4" />
                <circle cx="50" cy="250" r="6" fill="#06b6d4" opacity="0.7">
                  <animate attributeName="r" values="6;10;6" dur="2.4s" repeatCount="indefinite" />
                </circle>

                <line x1="200" y1="250" x2="350" y2="250" stroke="url(#aiGradient)" strokeWidth="1.5" opacity="0.4" />
                <circle cx="350" cy="250" r="6" fill="#8b5cf6" opacity="0.7">
                  <animate attributeName="r" values="6;10;6" dur="2.2s" repeatCount="indefinite" />
                </circle>

                {/* Data flow lines */}
                <path d="M 100,100 Q 150,150 200,250" stroke="url(#aiGradient)" strokeWidth="1" fill="none" opacity="0.3">
                  <animate attributeName="stroke-dasharray" values="0,100;100,0" dur="3s" repeatCount="indefinite" />
                </path>
                <path d="M 300,100 Q 250,150 200,250" stroke="url(#aiGradient)" strokeWidth="1" fill="none" opacity="0.3">
                  <animate attributeName="stroke-dasharray" values="0,100;100,0" dur="3s" repeatCount="indefinite" />
                </path>
              </svg>

              {/* Fade gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-l from-transparent via-black/40 to-black pointer-events-none" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
