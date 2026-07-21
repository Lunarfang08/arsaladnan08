"use client";

import { Navigation } from "@/components/landing/navigation";
import { HeroSection } from "@/components/landing/hero-section";
import { PortfolioVisual } from "@/components/landing/portfolio-visual-loader";
import { FeaturesSection } from "@/components/landing/features-section";
import { ProjectsSection } from "@/components/landing/projects-section";
import { SkillsSection } from "@/components/landing/skills-section";
import { HowItWorksSection } from "@/components/landing/how-it-works-section";
import { ExperienceSection } from "@/components/landing/experience-section";
import { CtaSection } from "@/components/landing/cta-section";
import { ImpactSection } from "@/components/landing/impact-section";
import { TechMarqueeSection } from "@/components/landing/tech-marquee-section";
import { FooterSection } from "@/components/landing/footer-section";
import { SectionTransition } from "@/components/section-transition";
import { SectionBridge } from "@/components/section-bridge";
import { ScrollProgress } from "@/components/scroll-progress";
import { SystemVisualSection } from "@/components/landing/system-visual-section";
import { ChatWidget } from "@/components/chat-widget";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-x-hidden">
      <ScrollProgress />
      <PortfolioVisual />
      <ChatWidget />

      <div className="relative z-10">
        <Navigation />
        <HeroSection />

        <SectionBridge label="Stack" accent="violet" />
        <SectionTransition variant="scale-in">
          <SkillsSection />
        </SectionTransition>

        <TechMarqueeSection />

        <SectionBridge label="Selected Work" accent="mixed" />
        <SectionTransition variant="perspective-tilt">
          <ProjectsSection />
        </SectionTransition>

        <SectionBridge label="Expertise" accent="cyan" />
        <SectionTransition variant="reveal-3d">
          <FeaturesSection />
        </SectionTransition>

        <SectionBridge label="Impact" accent="violet" />
        <SectionTransition variant="fade-up">
          <ImpactSection />
        </SectionTransition>

        <SystemVisualSection />

        <SectionBridge label="Career Path" accent="cyan" />
        <SectionTransition variant="fade-up">
          <HowItWorksSection />
        </SectionTransition>

        <SectionBridge label="Timeline" accent="mixed" />
        <SectionTransition variant="slide-blur">
          <ExperienceSection />
        </SectionTransition>

        <SectionBridge label="Connect" accent="violet" />
        <SectionTransition variant="split-rise">
          <CtaSection />
        </SectionTransition>

        <FooterSection />
      </div>
    </main>
  );
}
