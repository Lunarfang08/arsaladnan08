"use client";

import { useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { BrainCircuit, CloudCog, Code2, Database, Eye, GitBranch, Radio, ShieldCheck } from "lucide-react";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";

const chapters = [
  { number: "01", eyebrow: "Reason", title: "Context becomes clarity.", body: "Grounded AI pipelines turn complex inputs into reliable decisions." },
  { number: "02", eyebrow: "Coordinate", title: "Agents move as one.", body: "Purpose-built agents validate, recover, and deliver with observable control." },
  { number: "03", eyebrow: "Scale", title: "Built for production.", body: "Fast services and resilient architecture convert intelligence into outcomes." },
] as const;

const phaseMeta = [
  { word: "THINK", flow: "Context synthesis", input: "Live context", output: "Reasoning mesh", metric: "99.9%", metricLabel: "confidence", tags: ["Ground", "Interpret", "Decide"] },
  { word: "SYNC", flow: "Agent coordination", input: "06 active agents", output: "Shared consensus", metric: "42ms", metricLabel: "handoff", tags: ["Delegate", "Validate", "Recover"] },
  { word: "SCALE", flow: "Production runtime", input: "Global edge", output: "Healthy output", metric: "12", metricLabel: "live regions", tags: ["Observe", "Protect", "Deliver"] },
] as const;

const mapNodes = [
  { label: "Context", icon: Database },
  { label: "Planner", icon: GitBranch },
  { label: "Signals", icon: Radio },
  { label: "Memory", icon: BrainCircuit },
  { label: "Tools", icon: Code2 },
  { label: "Guard", icon: ShieldCheck },
  { label: "Runtime", icon: CloudCog },
  { label: "Observe", icon: Eye },
] as const;

const nodeLayouts = [
  [[13, 18], [16, 39], [13, 62], [18, 82], [82, 18], [87, 39], [84, 62], [80, 82]],
  [[50, 8], [75, 16], [89, 42], [82, 72], [57, 90], [29, 84], [11, 58], [18, 27]],
  [[15, 19], [38, 19], [62, 19], [85, 19], [15, 81], [38, 81], [62, 81], [85, 81]],
] as const;

function SystemFlowVisual({ phase }: { phase: number }) {
  const meta = phaseMeta[phase];
  const layout = nodeLayouts[phase];
  return (
    <div className="system-map relative h-full w-full overflow-hidden rounded-[28px] border border-white/[0.09] bg-[#05090e] shadow-[0_40px_120px_-55px_rgba(34,211,238,.35)]" aria-hidden>
      <div className="absolute inset-0 system-map-grid opacity-50" />
      <div className="system-map-sweep absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-cyan-300/[0.055] to-transparent" />
      <div className="absolute left-5 top-5 z-30 flex items-center gap-2 font-mono text-[8px] uppercase tracking-[0.2em] text-white/35">
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cyan-300 shadow-[0_0_10px_#67e8f9]" /> Live agent topology
      </div>
      <div className="absolute right-5 top-5 z-30 font-mono text-[8px] uppercase tracking-[0.18em] text-emerald-200/55">Network healthy</div>

      <svg key={phase} className="absolute inset-0 z-10 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        <defs>
          <linearGradient id={`map-line-${phase}`} x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#67e8f9" stopOpacity=".18" />
            <stop offset=".55" stopColor="#67e8f9" stopOpacity=".7" />
            <stop offset="1" stopColor="#a78bfa" stopOpacity=".25" />
          </linearGradient>
        </defs>
        {layout.map(([x, y], index) => (
          <g key={mapNodes[index].label}>
            <line x1="50" y1="50" x2={x} y2={y} stroke={`url(#map-line-${phase})`} strokeWidth=".18" strokeDasharray="1 1.4" className="system-map-line" />
            <circle r=".55" fill={index % 2 ? "#a78bfa" : "#67e8f9"} className="system-map-packet">
              <animate attributeName="cx" values={`50;${x};50`} dur={`${3.2 + index * 0.19}s`} begin={`${index * -0.35}s`} repeatCount="indefinite" />
              <animate attributeName="cy" values={`50;${y};50`} dur={`${3.2 + index * 0.19}s`} begin={`${index * -0.35}s`} repeatCount="indefinite" />
              <animate attributeName="opacity" values="0;1;0" dur={`${3.2 + index * 0.19}s`} begin={`${index * -0.35}s`} repeatCount="indefinite" />
            </circle>
          </g>
        ))}
      </svg>

      {mapNodes.map((node, index) => {
        const Icon = node.icon;
        const [x, y] = layout[index];
        return (
          <div key={node.label} className="system-map-node absolute z-20 -translate-x-1/2 -translate-y-1/2" style={{ left: `${x}%`, top: `${y}%` }}>
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/[0.11] bg-[#090f16] shadow-[0_12px_30px_rgba(0,0,0,.5)] sm:h-14 sm:w-14">
              <Icon className={`h-4 w-4 ${index % 2 ? "text-violet-300/80" : "text-cyan-300/80"}`} />
            </div>
            <span className="mt-2 block text-center font-mono text-[7px] uppercase tracking-[0.16em] text-white/40">{node.label}</span>
          </div>
        );
      })}

      <div className="system-nexus absolute left-1/2 top-1/2 z-40 flex h-[29%] min-h-28 w-[29%] min-w-28 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-cyan-200/20 bg-[#071018] shadow-[0_0_70px_rgba(34,211,238,.18),inset_0_0_45px_rgba(34,211,238,.06)]">
        <div className="system-nexus-ring absolute inset-[-12%] rounded-full border border-dashed border-cyan-200/20" />
        <div className="system-nexus-ring-reverse absolute inset-[-25%] rounded-full border border-violet-300/10" />
        <div className="relative text-center">
          <p className="font-mono text-[7px] uppercase tracking-[0.2em] text-cyan-200/45">Arsal / Nexus</p>
          <p key={meta.word} className="system-phase-swap mt-2 text-[clamp(1.35rem,3vw,2.5rem)] font-light tracking-[-0.04em] text-white">{meta.word}</p>
          <div className="mx-auto mt-2 h-px w-10 bg-gradient-to-r from-transparent via-cyan-300/70 to-transparent" />
          <p key={meta.metric} className="system-phase-swap mt-2 font-mono text-[8px] uppercase tracking-[0.16em] text-white/40">{meta.metric} {meta.metricLabel}</p>
        </div>
      </div>

      <div className="absolute bottom-5 left-1/2 z-40 flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-white/[0.08] bg-[#080d13] p-1.5">
        {phaseMeta.map((item, index) => (
          <span key={item.word} className={`rounded-full px-3 py-1.5 font-mono text-[7px] uppercase tracking-[0.16em] transition-all duration-500 ${phase === index ? "bg-cyan-300/10 text-cyan-200" : "text-white/25"}`}>{item.word}</span>
        ))}
      </div>
    </div>
  );
}

export function SystemVisualSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const visualRef = useRef<HTMLDivElement>(null);
  const activeChapter = useRef(0);
  const [activePhase, setActivePhase] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const svgs = () => Array.from(section.querySelectorAll("svg")) as SVGSVGElement[];
    const play = () => svgs().forEach((svg) => svg.unpauseAnimations?.());
    const pause = () => svgs().forEach((svg) => svg.pauseAnimations?.());

    section.dataset.active = "true";
    play();

    const io = new IntersectionObserver(
      ([entry]) => {
        section.dataset.active = entry.isIntersecting ? "true" : "false";
        if (entry.isIntersecting) play();
        else pause();
      },
      { threshold: 0.15 }
    );
    io.observe(section);
    return () => io.disconnect();
  }, [activePhase]);

  useGSAP(() => {
    if (!sectionRef.current) return;
    const panels = gsap.utils.toArray<HTMLElement>(".system-chapter");

    gsap.set(panels, { autoAlpha: 0, y: 16, pointerEvents: "none" });
    gsap.set(panels[0], { autoAlpha: 1, y: 0, pointerEvents: "auto" });
    if (prefersReducedMotion()) return;

    const showChapter = (index: number) => {
      if (index === activeChapter.current) return;
      activeChapter.current = index;
      setActivePhase(index);
      panels.forEach((panel, panelIndex) => {
        gsap.to(panel, {
          autoAlpha: panelIndex === index ? 1 : 0,
          y: panelIndex === index ? 0 : panelIndex < index ? -16 : 16,
          pointerEvents: panelIndex === index ? "auto" : "none",
          duration: 0.38,
          ease: "power3.out",
          overwrite: true,
        });
      });
    };

    const controller = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: "top 65%",
      end: "bottom 40%",
      onUpdate: (self) => {
        showChapter(Math.min(2, Math.floor(self.progress * 3)));
        gsap.set(".system-section-progress", { scaleX: self.progress });
      },
    });

    gsap.fromTo(
      visualRef.current,
      { autoAlpha: 0, y: 24 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 82%", once: true },
      }
    );

    return () => controller.kill();
  }, { scope: sectionRef });

  return (
    <section
      id="system-showcase"
      ref={sectionRef}
      data-active="true"
      className="relative z-20 bg-[#030508] py-20 lg:py-28"
      aria-label="Interactive AI system architecture"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_68%_48%,rgba(8,145,178,0.12),transparent_28%),radial-gradient(circle_at_30%_46%,rgba(124,58,237,0.08),transparent_34%)]" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/45 to-transparent" />

      <div className="relative z-20 mx-auto grid max-w-[1440px] items-center gap-10 px-6 lg:grid-cols-[minmax(280px,0.85fr)_minmax(0,1.35fr)] lg:gap-14 lg:px-12">
        <div className="flex min-h-[280px] flex-col justify-between gap-8 lg:min-h-[460px]">
          <div>
            <div className="mb-8 flex items-center gap-3 font-mono text-[9px] uppercase tracking-[0.23em] text-white/35">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_12px_rgba(103,232,249,0.9)]" />
              Intelligent systems / scroll to explore
            </div>

            <div className="relative min-h-[210px] lg:min-h-[260px]">
              {chapters.map((chapter, index) => (
                <article
                  key={chapter.number}
                  style={{ visibility: index === 0 ? "visible" : "hidden", opacity: index === 0 ? 1 : 0 }}
                  className="system-chapter absolute inset-0"
                >
                  <div className="mb-5 flex items-center gap-3 font-mono text-[9px] uppercase tracking-[0.23em] text-cyan-200/55">
                    <span>{chapter.number}</span><span className="h-px w-9 bg-cyan-300/35" />{chapter.eyebrow}
                  </div>
                  <h2 className="max-w-[16ch] text-[clamp(2.1rem,3.4vw,3.8rem)] font-display leading-[0.96] tracking-[-0.035em] text-white">{chapter.title}</h2>
                  <p className="mt-5 max-w-[320px] text-[14px] leading-6 text-white/55">{chapter.body}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="hidden items-center gap-4 lg:flex">
            <span className="font-mono text-[8px] uppercase tracking-[0.2em] text-white/25">Explore</span>
            <div className="h-px flex-1 overflow-hidden bg-white/10">
              <div className="system-section-progress h-full origin-left scale-x-0 bg-gradient-to-r from-cyan-300/85 to-violet-400/85" />
            </div>
            <span className="font-mono text-[8px] uppercase tracking-[0.2em] text-white/25">03 states</span>
          </div>
        </div>

        <div ref={visualRef} className="relative h-[min(62svh,620px)] w-full">
          <div className="absolute right-0 top-[-2.5rem] z-40 hidden items-center gap-2 font-mono text-[8px] uppercase tracking-[0.18em] text-white/25 lg:flex">
            {phaseMeta.map((phase, index) => (
              <span key={phase.word} className={`flex items-center gap-2 transition-colors duration-500 ${activePhase === index ? "text-cyan-200/80" : "text-white/20"}`}>
                <span className={`h-1.5 w-1.5 rounded-full transition-all duration-500 ${activePhase === index ? "scale-100 bg-cyan-300 shadow-[0_0_8px_rgba(103,232,249,.8)]" : "scale-75 bg-white/20"}`} />
                {phase.word}
              </span>
            ))}
          </div>
          <SystemFlowVisual phase={activePhase} />
        </div>
      </div>
    </section>
  );
}
