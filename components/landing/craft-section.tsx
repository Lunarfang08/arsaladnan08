"use client";

import {
  BrainCircuit,
  Cloud,
  Code2,
  Database,
  Boxes,
  Cpu,
  GitBranch,
  Layers,
  Network,
  Server,
  Sparkles,
  Terminal,
  Workflow,
  Zap,
} from "lucide-react";
import { StaggeredGrid, type BentoItem } from "@/components/landing/staggered-grid";

const gridItems = [
  { label: "LangChain", hint: "Agents", icon: <BrainCircuit className="h-6 w-6" /> },
  { label: "FastAPI", hint: "Backend", icon: <Server className="h-6 w-6" /> },
  { label: "Next.js", hint: "Frontend", icon: <Layers className="h-6 w-6" /> },
  { label: "TypeScript", hint: "Language", icon: <Code2 className="h-6 w-6" /> },
  { label: "Docker", hint: "Runtime", icon: <Boxes className="h-6 w-6" /> },
  { label: "AWS", hint: "Cloud", icon: <Cloud className="h-6 w-6" /> },
  { label: "MongoDB", hint: "Data", icon: <Database className="h-6 w-6" /> },
  { label: "RAG", hint: "Retrieval", icon: <Network className="h-6 w-6" /> },
  { label: "LangGraph", hint: "Orchestration", icon: <Workflow className="h-6 w-6" /> },
  { label: "Python", hint: "Core", icon: <Terminal className="h-6 w-6" /> },
  { label: "Node.js", hint: "Services", icon: <Cpu className="h-6 w-6" /> },
  { label: "Git", hint: "Delivery", icon: <GitBranch className="h-6 w-6" /> },
  { label: "OpenAI", hint: "Models", icon: <Sparkles className="h-6 w-6" /> },
  { label: "Perf", hint: "Optimize", icon: <Zap className="h-6 w-6" /> },
];

const bentoItems: BentoItem[] = [
  {
    id: "ai",
    title: "AI Systems",
    subtitle: "Agents · RAG · LLMs",
    description: "Production agent pipelines with grounded retrieval and cost control.",
    icon: <BrainCircuit className="h-5 w-5" />,
  },
  {
    id: "stack",
    title: "Full-Stack",
    subtitle: "APIs · UI · Data",
    description: "End-to-end products from FastAPI backends to Next.js interfaces.",
    icon: <Layers className="h-5 w-5" />,
  },
  {
    id: "cloud",
    title: "Cloud Ready",
    subtitle: "Docker · AWS · Edge",
    description: "Containerized services, resilient deploys, and observable runtimes.",
    icon: <Cloud className="h-5 w-5" />,
  },
];

export function CraftSection() {
  return (
    <section
      id="craft"
      className="below-fold relative scroll-mt-24 overflow-hidden bg-black pb-8 pt-10 lg:pb-12 lg:pt-16"
    >
      <div className="pointer-events-none absolute inset-0">
        <div
          className="absolute left-1/2 top-[18%] h-[40%] w-[60%] -translate-x-1/2 opacity-40"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(167,139,250,0.12) 0%, transparent 70%)",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-12">
        <div className="mb-2 px-2 lg:mb-4">
          <span className="inline-flex items-center gap-3 font-mono text-sm text-white/55">
            <span className="h-px w-8 bg-violet-300/40" />
            Capability mosaic
          </span>
        </div>

        <StaggeredGrid
          centerText="CRAFT"
          items={gridItems}
          bentoItems={bentoItems}
        />
      </div>
    </section>
  );
}
