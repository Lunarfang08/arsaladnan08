"use client";

import { Download, FileText } from "lucide-react";
import { DitherField } from "@/registry/magicui/dither-field";

export function ResumeSection() {
  return (
    <section id="resume" aria-labelledby="resume-title" className="relative scroll-mt-24 py-12 lg:py-16">
      <div className="relative mx-auto max-w-[1400px]">
        <DitherField
          pattern="horizon"
          color={["#2e1065", "#8b5cf6", "#67e8f9"]}
          intensity={0.3}
          speed={0.5}
          className="bg-background relative flex min-h-[360px] flex-col items-center justify-center gap-5 overflow-hidden px-6 py-20 text-center md:px-12 [&>div:first-child]:[mask-image:linear-gradient(to_bottom,transparent,black_30%,black_65%,transparent)]"
        >
          <span className="font-mono text-sm uppercase tracking-[0.2em] text-cyan-200">Experience, at a glance</span>
          <h2 id="resume-title" className="max-w-2xl font-display text-3xl tracking-tight text-balance text-foreground md:text-5xl">
            AI engineering. Full-stack delivery.
          </h2>
          <p className="max-w-md text-base leading-relaxed text-foreground/80 text-balance">
            My experience, skills, and project highlights in one PDF — ready to save and share.
          </p>
          <a
            href="/ARSAL_RESUME.pdf"
            download="Arsal-Adnan-CV.pdf"
            className="group relative mt-2 inline-flex items-center gap-4 overflow-hidden rounded-xl border border-cyan-200/30 bg-background/85 py-3 pl-4 pr-3 text-left shadow-[0_0_30px_rgba(139,92,246,0.12)] backdrop-blur-md transition-colors hover:border-cyan-200/70 hover:bg-cyan-950/60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-200"
          >
            <FileText aria-hidden="true" className="h-6 w-6 text-cyan-200" />
            <span className="pr-4">
              <span className="block text-base font-medium text-foreground">Download my CV</span>
              <span className="block font-mono text-xs tracking-widest text-foreground/55">ARSAL ADNAN · PDF</span>
            </span>
            <span className="flex h-11 w-11 items-center justify-center rounded-lg border border-cyan-200/20 bg-cyan-200/10 text-cyan-200 transition-colors group-hover:bg-cyan-200 group-hover:text-slate-950">
              <Download aria-hidden="true" className="h-5 w-5 motion-safe:transition-transform motion-safe:group-hover:translate-y-1" />
            </span>
          </a>
        </DitherField>
      </div>
    </section>
  );
}
