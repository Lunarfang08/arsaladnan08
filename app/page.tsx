"use client";

import dynamic from "next/dynamic";
import { Navigation } from "@/components/landing/navigation";
import { HeroSection } from "@/components/landing/hero-section";
import { SkillsSection } from "@/components/landing/skills-section";
import { TechMarqueeSection } from "@/components/landing/tech-marquee-section";
import { CraftSection } from "@/components/landing/craft-section";
import { ProjectsSection } from "@/components/landing/projects-section";
import { FeaturesSection } from "@/components/landing/features-section";
import { ImpactSection } from "@/components/landing/impact-section";
import { HowItWorksSection } from "@/components/landing/how-it-works-section";
import { ExperienceSection } from "@/components/landing/experience-section";
import { CtaSection } from "@/components/landing/cta-section";
import { FooterSection } from "@/components/landing/footer-section";
import { SystemVisualSection } from "@/components/landing/system-visual-section";
import { SectionBridge } from "@/components/section-bridge";
import { ScrollProgress } from "@/components/scroll-progress";
import { ResumeSection } from "@/components/landing/resume-section";

const ParticlesSection = dynamic(
  () => import("@/components/landing/particles-section").then((m) => m.ParticlesSection),
  { ssr: false }
);
const ChatWidget = dynamic(
  () => import("@/components/chat-widget").then((m) => m.ChatWidget),
  { ssr: false }
);

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-x-hidden">
      <ScrollProgress />
      <ChatWidget />

      <div className="relative z-10">
        <Navigation />
        <HeroSection />

        <SectionBridge label="Stack" accent="violet" />
        <SkillsSection />

        <TechMarqueeSection />

        <SectionBridge label="Craft" accent="mixed" />
        <CraftSection />

        <SectionBridge label="Selected Work" accent="mixed" />
        <ProjectsSection />

        <SectionBridge label="Expertise" accent="cyan" />
        <FeaturesSection />

        <SectionBridge label="Signal" accent="cyan" />
        <ParticlesSection />

        <SectionBridge label="Impact" accent="violet" />
        <ImpactSection />

        <SystemVisualSection />

        <SectionBridge label="Career Path" accent="cyan" />
        <HowItWorksSection />

        <SectionBridge label="Timeline" accent="mixed" />
        <ExperienceSection />
        <ResumeSection />

        <SectionBridge label="Connect" accent="violet" />
        <CtaSection />

        <FooterSection />
      </div>
    </main>
  );
}
