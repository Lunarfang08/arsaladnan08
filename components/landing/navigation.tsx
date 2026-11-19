"use client";

import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";

const navLinks = [
  { name: "Skills",     href: "#skills"     },
  { name: "Projects",   href: "#projects"   },
  { name: "About",      href: "#features"   },
  { name: "Experience", href: "#experience" },
];

export function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const menuRef = useRef<HTMLDialogElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const menu = menuRef.current;
    if (!menu || !isMobileMenuOpen) return;
    menu.showModal();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const desktop = window.matchMedia("(min-width: 768px)");
    const closeOnDesktop = () => {
      if (desktop.matches) setIsMobileMenuOpen(false);
    };
    desktop.addEventListener("change", closeOnDesktop);
    return () => {
      menu.close();
      document.body.style.overflow = previousOverflow;
      desktop.removeEventListener("change", closeOnDesktop);
      menuButtonRef.current?.focus();
    };
  }, [isMobileMenuOpen]);

  // Step 8a: smooth bg/blur transition via GSAP ScrollTrigger (not useState)
  useGSAP(() => {
    if (!headerRef.current) return;

    // Hero exit → navbar becomes opaque/blurred
    ScrollTrigger.create({
      trigger: "body",
      start: "top -80px",  // 80px from the very top
      onEnter: () => {
        gsap.to(headerRef.current, {
          "--nav-bg": "0.85",   // drives the custom property below via inline style
          duration: 0.4,
          ease: "power2.out",
          overwrite: true,
        });
      },
      onLeaveBack: () => {
        gsap.to(headerRef.current, {
          duration: 0.4,
          ease: "power2.out",
          overwrite: true,
        });
      },
    });
  });

  // Step 8a: scroll position class toggle (efficient, no GSAP needed for this part)
  const [isScrolled, setIsScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Keep the active link tied to the section nearest the navbar/viewport focus.
  // This is deterministic on initial hash jumps as well as normal scrolling.
  useEffect(() => {
    const sectionIds = navLinks.map((l) => l.href.replace("#", ""));
    let frameId = 0;

    const updateActiveSection = () => {
      frameId = 0;
      const focusLine = Math.min(160, window.innerHeight * 0.25);
      const sections = sectionIds
        .map((id) => ({ id, element: document.getElementById(id) }))
        .filter((section): section is { id: string; element: HTMLElement } => Boolean(section.element));

      if (!sections.length) return;

      const current = [...sections]
        .reverse()
        .find(({ element }) => element.getBoundingClientRect().top <= focusLine);

      setActiveSection(current?.id ?? "");
    };

    const scheduleUpdate = () => {
      if (!frameId) frameId = window.requestAnimationFrame(updateActiveSection);
    };

    updateActiveSection();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    window.addEventListener("hashchange", scheduleUpdate);

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      window.removeEventListener("hashchange", scheduleUpdate);
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, []);

  // Entrance animation for the nav itself
  useGSAP(() => {
    if (prefersReducedMotion()) return;
    gsap.from(headerRef.current, {
      y: -12,
      opacity: 0,
      duration: 0.5,
      delay: 0.12,
      ease: "power3.out",
    });
  });

  return (
    <header
      ref={headerRef}
      className={`fixed z-50 transition-[top,left,right] duration-500 ${
        isScrolled ? "top-4 left-4 right-4" : "top-0 left-0 right-0"
      }`}
    >
      <nav
        className={`mx-auto transition-all duration-500 ${
          isScrolled || isMobileMenuOpen
            ? "bg-background/90 border border-foreground/10 rounded-2xl shadow-lg max-w-[1200px]"
            : "bg-transparent max-w-[1400px]"
        }`}
      >
        <div
          className={`flex items-center justify-between transition-all duration-500 px-6 lg:px-8 ${
            isScrolled ? "h-14" : "h-20"
          }`}
        >
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group">
            <span
              className={`font-display tracking-tight transition-all duration-500 ${
                isScrolled ? "text-xl text-foreground" : "text-2xl text-white"
              }`}
            >
              ARSAL
            </span>
            <span
              className={`font-mono transition-all duration-500 ${
                isScrolled ? "text-[10px] mt-0.5 text-muted-foreground" : "text-xs mt-1 text-white/60"
              }`}
            >
              DEV
            </span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-5 lg:gap-12">
            {navLinks.map((link) => {
              const sectionId = link.href.replace("#", "");
              const isActive = activeSection === sectionId;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  aria-current={isActive ? "location" : undefined}
                  onClick={() => setActiveSection(sectionId)}
                  className={`text-sm transition-colors duration-300 relative group ${
                    isScrolled ? "text-foreground/70 hover:text-foreground" : "text-white/70 hover:text-white"
                  }`}
                >
                  {link.name}
                  {/* Active indicator line */}
                  <span
                    className={`absolute -bottom-1 left-0 h-px transition-all duration-400 ${
                      isScrolled ? "bg-foreground" : "bg-white"
                    } ${isActive ? "w-full" : "w-0 group-hover:w-full"}`}
                  />
                </a>
              );
            })}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="mailto:arsaladnan07@gmail.com"
              className={`transition-all duration-500 ${
                isScrolled
                  ? "text-xs text-foreground/70 hover:text-foreground"
                  : "text-sm text-white/70 hover:text-white"
              }`}
            >
              Email
            </a>
            <a
              href="https://linkedin.com/in/arsaladnan"
              target="_blank"
              rel="noopener noreferrer"
              className={`transition-all duration-500 ${
                isScrolled
                  ? "text-xs text-foreground/70 hover:text-foreground"
                  : "text-sm text-white/70 hover:text-white"
              }`}
            >
              LinkedIn
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            ref={menuButtonRef}
            type="button"
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`md:hidden p-2 transition-colors duration-500 ${
              isScrolled || isMobileMenuOpen ? "text-foreground" : "text-white"
            }`}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <dialog
        ref={menuRef}
        id="mobile-navigation"
        aria-label="Navigation menu"
        onCancel={() => setIsMobileMenuOpen(false)}
        className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto border-0 bg-background p-0 text-foreground backdrop:bg-black/80"
        data-lenis-prevent
      >
        <div className="flex h-20 items-center justify-between border-b border-foreground/10 px-6">
          <span className="font-display text-xl">ARSAL <span className="font-mono text-xs text-muted-foreground">DEV</span></span>
          <button type="button" onClick={() => setIsMobileMenuOpen(false)} aria-label="Close menu" className="grid h-11 w-11 place-items-center rounded-full border border-foreground/15"><X className="h-5 w-5" /></button>
        </div>
        <div className="flex min-h-[calc(100dvh-5rem)] flex-col px-6 py-6">
          <div className="flex flex-1 flex-col justify-center gap-5 py-6">
            {navLinks.map((link, i) => {
              const sectionId = link.href.replace("#", "");
              const isActive = activeSection === sectionId;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  aria-current={isActive ? "location" : undefined}
                  onClick={() => {
                    setActiveSection(sectionId);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`text-[clamp(1.75rem,7vw,3rem)] font-display transition-all duration-500 ${
                    isActive ? "text-primary" : "text-foreground hover:text-muted-foreground"
                  } ${
                    isMobileMenuOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                  }`}
                  style={{ transitionDelay: isMobileMenuOpen ? `${i * 75}ms` : "0ms" }}
                >
                  {link.name}
                </a>
              );
            })}
          </div>

          <div
            className={`flex flex-wrap gap-3 pt-6 border-t border-foreground/10 transition-all duration-500 ${
              isMobileMenuOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
            style={{ transitionDelay: isMobileMenuOpen ? "300ms" : "0ms" }}
          >
            <Button
              variant="outline"
              className="flex-1 rounded-full h-14 text-base"
              onClick={() => {
                window.open("mailto:arsaladnan07@gmail.com");
                setIsMobileMenuOpen(false);
              }}
            >
              Email
            </Button>
            <Button
              className="flex-1 bg-foreground text-background rounded-full h-14 text-base"
              onClick={() => {
                window.open("https://linkedin.com/in/arsaladnan", "_blank");
                setIsMobileMenuOpen(false);
              }}
            >
              LinkedIn
            </Button>
          </div>
        </div>
      </dialog>
    </header>
  );
}
