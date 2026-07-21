"use client";

const rowA = [
  "LangChain", "LangGraph", "FastAPI", "Next.js", "React", "TypeScript",
  "OpenAI", "Anthropic", "Docker", "AWS", "MongoDB", "PostgreSQL",
  "RAG", "FAISS", "TensorFlow", "Tailwind CSS", "Node.js", "Vercel",
];

const rowB = [
  "Python", "WebSocket", "REST APIs", "Flutter", "PyTorch", "Ollama",
  "CI/CD", "Microservices", "JWT", "Redis", "GraphQL", "Three.js",
  "GSAP", "Agentic AI", "Prompt Engineering", "CloudFlare", "Nginx", "Git",
];

export function TechMarqueeSection() {
  return (
    <section id="tech-stack" className="relative py-16 lg:py-20 overflow-hidden border-y border-white/[0.06]">
      <div className="mb-8 px-6 lg:px-12 max-w-[1400px] mx-auto">
        <span className="inline-flex items-center gap-3 text-sm font-mono text-foreground/50">
          <span className="h-px w-8 bg-foreground/25" />
          Tools &amp; Technologies
        </span>
      </div>

      <div className="relative flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
        <div className="marquee flex shrink-0 items-center gap-3 pr-3">
          {[...rowA, ...rowA].map((tech, i) => (
            <span key={`a-${tech}-${i}`} className="surface-chip px-5 py-2.5 text-sm font-mono text-foreground/70 whitespace-nowrap">
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div className="relative mt-4 flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
        <div className="marquee-reverse flex shrink-0 items-center gap-3 pr-3">
          {[...rowB, ...rowB].map((tech, i) => (
            <span key={`b-${tech}-${i}`} className="surface-chip px-5 py-2.5 text-sm font-mono text-foreground/70 whitespace-nowrap">
              {tech}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
