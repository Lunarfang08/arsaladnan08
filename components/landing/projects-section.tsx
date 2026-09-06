"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    title: "DocGreet — AI Clinic Booking",
    description: "Conversational, multi-tenant clinic booking assistant that only offers real doctor slots from live Postgres schedules. Patients book in chat; clinic admins manage doctors and hours; superadmins provision clinics.",
    url: "https://chatbot-frontend-pwzz.onrender.com/",
    tags: ["Next.js", "LangChain", "FastAPI", "PostgreSQL", "Socket.io"],
  },
  {
    title: "PlanetOCR — Intelligent Document Processing",
    description: "AI-powered OCR and IDP platform combining multiple OCR/VLM engines for classification, field extraction, and structured JSON. An AI advisor recommends the right engine and tier, with live document testing and REST APIs.",
    url: "https://dev.planetocr.ai/",
    tags: ["OCR", "IDP", "VLM", "REST API"],
  },
  {
    title: "Letteryn — AI Job Applier",
    description: "Private career studio that helps you look hired before you apply — sharper stories, tailored applications, and interview-ready presence with an AI-assisted job search workflow.",
    url: "https://aijobapplier.vercel.app/",
    tags: ["Next.js", "AI", "Career", "Vercel"],
  },
  {
    title: "AI Fullstack Project Generator Agent",
    description: "Autonomous agent that generates production-ready full-stack applications from text prompts. Supports React/Vue/Angular with Express/Flask/Django/FastAPI backends. 40% API cost reduction via Anthropic prompt caching.",
    url: "https://frontend-mu-self-95.vercel.app/",
    tags: ["FastAPI", "LangChain", "LangGraph", "Docker", "Anthropic", "FAISS"],
  },
  {
    title: "AI-Powered Customer Chatbot with Booking",
    description: "LLM-based chatbot for hotel, bus, and tour-package bookings with intent classification, entity extraction, and RAG-based knowledge retrieval.",
    url: "#",
    tags: ["FastAPI", "LangChain", "RAG", "MongoDB", "LLM"],
  },
  {
    title: "NumBuddy — E-Learning Platform",
    description: "Innovative adaptive math learning platform for dyscalculia with secure JWT authentication, bcrypt password hashing, and role-based access control.",
    url: "https://numbuddy.vercel.app/",
    tags: ["MERN Stack", "JWT", "bcrypt", "RBAC"],
  },
  {
    title: "Support Team Task Manager",
    description: "Task management app built with Next.js 14 and TypeScript, featuring real-time tracking, countdown timers, idle detection, and Excel export.",
    url: "https://webmanagmenttaskegeeks.vercel.app/",
    tags: ["Next.js 14", "TypeScript", "Tailwind CSS"],
  },
  {
    title: "Chatreader API",
    description: "RESTful API using FastAPI and OpenAI GPT-3.5 for intent classification, data extraction, and memory-enabled chat interactions with MongoDB.",
    url: "#",
    tags: ["FastAPI", "OpenAI", "MongoDB", "spaCy"],
  },
  {
    title: "Payment API",
    description: "AI-powered Payment API extracting structured assignment details from user messages using OpenAI and FastAPI with Swagger documentation.",
    url: "#",
    tags: ["FastAPI", "OpenAI", "Python", "Swagger UI"],
  },
  {
    title: "Employee Management System",
    description: "Comprehensive HR system with payroll processing, ledger tracking, and payslip generation. Reduced HR workload by 25% and payroll errors by 20%.",
    url: "https://d-care-drab.vercel.app/",
    tags: ["MERN Stack", "Vercel", "MongoDB Atlas"],
  },
  {
    title: "Appointment Booking System",
    description: "Full-stack booking platform with form validation, date-time scheduling, and responsive UI enabling $500k cost savings through cloud optimization.",
    url: "https://hqc-web.vercel.app",
    tags: ["MERN Stack", "MongoDB", "Vercel"],
  },
  {
    title: "Claim Fighter",
    description: "Insurance claim management system with automated claim processing, document verification, and real-time tracking for seamless claim resolution.",
    url: "https://claimfighter-ldnw2.sevalla.app/",
    tags: ["React", "Node.js", "MongoDB", "Stripe"],
  },
  {
    title: "Orchestrated Recurring Coordination",
    description: "Enterprise workflow orchestration platform for managing recurring tasks and automated coordination across distributed systems.",
    url: "https://orchestrated-recurring-coordination.vercel.app/",
    tags: ["Next.js", "TypeScript", "Vercel", "PostgreSQL"],
  },
  {
    title: "Project Estimator",
    description: "AI-powered project estimation tool that analyzes project requirements and provides accurate time and cost predictions for better planning.",
    url: "https://project-estimator-alpha.vercel.app/",
    tags: ["React", "OpenAI", "Next.js", "TailwindCSS"],
  },
  {
    title: "D-Care System",
    description: "Healthcare management system enabling patient record management, appointment scheduling, and telemedicine integration for medical facilities.",
    url: "https://d-care-drab.vercel.app/",
    tags: ["MERN Stack", "MongoDB", "JWT", "Vercel"],
  },
  {
    title: "PubMed Research Platform",
    description: "Literature research platform with advanced search, paper recommendations, and collaborative tools for academic researchers.",
    url: "https://pubmed-livid.vercel.app/",
    tags: ["React", "TypeScript", "APIs", "Next.js"],
  },
  {
    title: "Web Management Task Manager",
    description: "Team task management solution with real-time collaboration, progress tracking, and performance analytics for web project teams.",
    url: "https://webmanagmenttaskegeeks.vercel.app/",
    tags: ["Next.js 14", "TypeScript", "TailwindCSS", "MongoDB"],
  },
  {
    title: "ClovApp",
    description: "Cross-platform application for community engagement and real-time notifications with responsive mobile-first design.",
    url: "https://clovapp.vercel.app",
    tags: ["React Native", "Node.js", "Firebase", "TailwindCSS"],
  },
  {
    title: "Voca Voice Translator",
    description: "Voice-to-voice translation app for quickly translating spoken conversations across languages.",
    url: "https://voca-voice-translator.vercel.app/",
    tags: ["Voice Translation", "Speech Recognition", "Text-to-Speech"],
  },
];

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
