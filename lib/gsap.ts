"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

// Register plugins
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

// Check for reduced motion preference
export const prefersReducedMotion = (): boolean => {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
};

// ===== REUSABLE ANIMATION HELPERS =====

/**
 * Fade up animation - element fades in and slides up
 */
export const fadeUp = (
  element: gsap.DOMTarget,
  options: {
    y?: number;
    duration?: number;
    delay?: number;
    ease?: string;
  } = {}
) => {
  if (prefersReducedMotion()) {
    gsap.set(element, { opacity: 1, y: 0 });
    return;
  }

  const { y = 60, duration = 1, delay = 0, ease = "power3.out" } = options;

  return gsap.from(element, {
    y,
    opacity: 0,
    duration,
    delay,
    ease,
  });
};

/**
 * Tilt-in animation - element tilts and fades in (3D effect)
 */
export const tiltIn = (
  element: gsap.DOMTarget,
  options: {
    rotateX?: number;
    rotateY?: number;
    y?: number;
    duration?: number;
    delay?: number;
    ease?: string;
  } = {}
) => {
  if (prefersReducedMotion()) {
    gsap.set(element, { opacity: 1, rotateX: 0, rotateY: 0, y: 0 });
    return;
  }

  const {
    rotateX = 15,
    rotateY = 0,
    y = 40,
    duration = 1.2,
    delay = 0,
    ease = "power3.out",
  } = options;

  return gsap.from(element, {
    rotateX,
    rotateY,
    y,
    opacity: 0,
    duration,
    delay,
    ease,
    transformOrigin: "center center",
    transformPerspective: 1000,
  });
};

/**
 * Stagger reveal - batch animation for multiple elements
 */
export const staggerReveal = (
  elements: gsap.DOMTarget,
  options: {
    y?: number;
    rotateX?: number;
    rotateY?: number;
    stagger?: number;
    duration?: number;
    delay?: number;
    ease?: string;
  } = {}
) => {
  if (prefersReducedMotion()) {
    gsap.set(elements, { opacity: 1, y: 0, rotateX: 0, rotateY: 0 });
    return;
  }

  const {
    y = 40,
    rotateX = 0,
    rotateY = 0,
    stagger = 0.1,
    duration = 0.8,
    delay = 0,
    ease = "power3.out",
  } = options;

  return gsap.from(elements, {
    y,
    rotateX,
    rotateY,
    opacity: 0,
    stagger,
    duration,
    delay,
    ease,
    transformOrigin: "center center",
    transformPerspective: 1000,
  });
};

/**
 * Scale in animation - element scales from small to normal
 */
export const scaleIn = (
  element: gsap.DOMTarget,
  options: {
    scale?: number;
    duration?: number;
    delay?: number;
    ease?: string;
  } = {}
) => {
  if (prefersReducedMotion()) {
    gsap.set(element, { opacity: 1, scale: 1 });
    return;
  }

  const { scale = 0.8, duration = 1, delay = 0, ease = "power3.out" } = options;

  return gsap.from(element, {
    scale,
    opacity: 0,
    duration,
    delay,
    ease,
  });
};

/**
 * Counter animation - animates number from 0 to target
 */
export const animateCounter = (
  element: HTMLElement,
  target: number,
  options: {
    duration?: number;
    decimals?: number;
    suffix?: string;
    ease?: string;
  } = {}
) => {
  if (prefersReducedMotion()) {
    element.textContent = target.toString() + (options.suffix || "");
    return;
  }

  const { duration = 2, decimals = 0, suffix = "", ease = "power2.out" } = options;

  const counter = { value: 0 };
  return gsap.to(counter, {
    value: target,
    duration,
    ease,
    onUpdate: () => {
      element.textContent = counter.value.toFixed(decimals) + suffix;
    },
  });
};

/**
 * Parallax effect on scroll
 */
export const parallaxScroll = (
  element: gsap.DOMTarget,
  options: {
    y?: number | string;
    speed?: number;
    trigger?: gsap.DOMTarget;
    start?: string;
    end?: string;
    scrub?: boolean | number;
  } = {}
) => {
  if (prefersReducedMotion()) return;

  const {
    y = "20%",
    speed = 1,
    trigger = element,
    start = "top bottom",
    end = "bottom top",
    scrub = true,
  } = options;

  return gsap.to(element, {
    y,
    ease: "none",
    scrollTrigger: {
      trigger,
      start,
      end,
      scrub,
    },
  });
};

/**
 * Reveal on scroll with ScrollTrigger
 */
export const revealOnScroll = (
  element: gsap.DOMTarget,
  options: {
    y?: number;
    rotateX?: number;
    rotateY?: number;
    scale?: number;
    duration?: number;
    start?: string;
    end?: string;
    scrub?: boolean | number;
    markers?: boolean;
  } = {}
) => {
  if (prefersReducedMotion()) {
    gsap.set(element, { opacity: 1, y: 0, rotateX: 0, rotateY: 0, scale: 1 });
    return;
  }

  const {
    y = 60,
    rotateX = 0,
    rotateY = 0,
    scale = 1,
    duration = 1,
    start = "top 85%",
    end = "top 50%",
    scrub = false,
    markers = false,
  } = options;

  return gsap.from(element, {
    y,
    rotateX,
    rotateY,
    scale: scale === 1 ? undefined : scale,
    opacity: 0,
    duration,
    ease: "power3.out",
    scrollTrigger: {
      trigger: element,
      start,
      end,
      scrub,
      markers,
      toggleActions: "play none none none",
    },
  });
};

/**
 * Batch reveal on scroll - for multiple similar elements
 */
export const batchRevealOnScroll = (
  elements: string | Element[],
  options: {
    y?: number;
    rotateX?: number;
    rotateY?: number;
    stagger?: number;
    duration?: number;
    start?: string;
    interval?: number;
  } = {}
) => {
  if (prefersReducedMotion()) {
    gsap.set(elements, { opacity: 1, y: 0, rotateX: 0, rotateY: 0 });
    return;
  }

  const {
    y = 60,
    rotateX = 0,
    rotateY = 0,
    stagger = 0.15,
    duration = 0.8,
    start = "top 85%",
    interval = 0.1,
  } = options;

  ScrollTrigger.batch(elements, {
    onEnter: (batch) => {
      gsap.from(batch, {
        y,
        rotateX,
        rotateY,
        opacity: 0,
        stagger,
        duration,
        ease: "power3.out",
        overwrite: true,
        transformOrigin: "center center",
        transformPerspective: 1000,
      });
    },
    start,
    interval,
  });
};

/**
 * Cleanup ScrollTrigger instances
 */
export const killScrollTriggers = (trigger?: ScrollTrigger | string) => {
  if (trigger) {
    if (typeof trigger === "string") {
      ScrollTrigger.getAll().forEach((st) => {
        if (st.vars.id === trigger) st.kill();
      });
    } else {
      trigger.kill();
    }
  } else {
    ScrollTrigger.getAll().forEach((st) => st.kill());
  }
};

/**
 * Refresh ScrollTrigger (useful after layout changes)
 */
export const refreshScrollTrigger = () => {
  ScrollTrigger.refresh();
};

// Export gsap and ScrollTrigger
export { gsap, ScrollTrigger, useGSAP };
export default gsap;
