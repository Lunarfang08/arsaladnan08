"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/dist/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function ScrollObject() {
  const containerRef = useRef<HTMLDivElement>(null);
  const objectRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!containerRef.current || !objectRef.current) return;

    // Smooth continuous scroll-based rotation
    gsap.to(objectRef.current, {
      scrollTrigger: {
        trigger: "body",
        onUpdate: (self) => {
          // Create smooth progressive rotation as user scrolls
          const progress = self.progress;
          gsap.set(objectRef.current, {
            rotationY: progress * 720, // Full rotations
            rotationX: Math.sin(progress * Math.PI * 2) * 15, // Gentle tilting
          });
        },
      },
    });

    // Hero Section - Initial state with intro animation
    ScrollTrigger.create({
      trigger: "#hero-section",
      onEnter: () => {
        gsap.to(objectRef.current, {
          rotationY: 0,
          rotationX: 0,
          scale: 1,
          duration: 0.8,
          ease: "power2.out",
        });
        gsap.to(screenRef.current, {
          opacity: 0.7,
          duration: 0.6,
        });
      },
    });

    // Features Section - Rotate and highlight screen
    ScrollTrigger.create({
      trigger: "#features",
      onEnter: () => {
        gsap.to(objectRef.current, {
          rotationY: 35,
          rotationX: -12,
          scale: 1.05,
          duration: 1.2,
          ease: "power2.inOut",
        });
        gsap.to(screenRef.current, {
          opacity: 1,
          filter: "brightness(1.4)",
          duration: 0.8,
        });
      },
    });

    // Skills Section - Tilt to show keyboard
    ScrollTrigger.create({
      trigger: "#skills",
      onEnter: () => {
        gsap.to(objectRef.current, {
          rotationY: -40,
          rotationX: 20,
          scale: 1.1,
          duration: 1.2,
          ease: "power2.inOut",
        });
        gsap.to(keyboardRef.current, {
          opacity: 1,
          duration: 0.8,
        });
      },
      onLeave: () => {
        gsap.to(keyboardRef.current, {
          opacity: 0.6,
          duration: 0.6,
        });
      },
    });

    // Projects Section - Aggressive angle
    ScrollTrigger.create({
      trigger: "#projects",
      onEnter: () => {
        gsap.to(objectRef.current, {
          rotationY: 60,
          rotationX: -25,
          scale: 1.15,
          duration: 1.3,
          ease: "back.out",
        });
        gsap.to(screenRef.current, {
          opacity: 1,
          filter: "brightness(1.6) saturate(1.3)",
          duration: 1,
        });
      },
    });

    // Experience Section - Rear view with ports visible
    ScrollTrigger.create({
      trigger: "#experience",
      onEnter: () => {
        gsap.to(objectRef.current, {
          rotationY: -70,
          rotationX: 30,
          scale: 1.12,
          duration: 1.2,
          ease: "power2.inOut",
        });
        gsap.to(portRef.current, {
          opacity: 1,
          duration: 0.8,
        });
      },
    });

    // How It Works - Transition to front view
    ScrollTrigger.create({
      trigger: "#how-it-works",
      onEnter: () => {
        gsap.to(objectRef.current, {
          rotationY: 15,
          rotationX: -8,
          scale: 1.08,
          duration: 1.3,
          ease: "power2.inOut",
        });
      },
    });

    // CTA Section - Full 360 spin
    ScrollTrigger.create({
      trigger: "#cta",
      onEnter: () => {
        gsap.to(objectRef.current, {
          rotationY: 360,
          rotationX: 0,
          scale: 1,
          duration: 2,
          ease: "back.out",
        });
      },
    });

    // Footer - Reset to normal
    ScrollTrigger.create({
      trigger: "footer",
      onEnter: () => {
        gsap.to(objectRef.current, {
          rotationY: 0,
          rotationX: 0,
          scale: 1,
          duration: 1,
          ease: "power2.out",
        });
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed right-8 top-1/2 -translate-y-1/2 w-72 h-72 z-40 pointer-events-none hidden lg:flex items-center justify-center"
    >
      {/* 3D AI Laptop Object */}
      <svg
        ref={objectRef}
        viewBox="0 0 300 400"
        className="w-full h-full"
        style={{
          transformStyle: "preserve-3d",
          perspective: "1000px",
        }}
      >
        <defs>
          <linearGradient id="laptopGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0ea5e9" />
            <stop offset="50%" stopColor="#06b6d4" />
            <stop offset="100%" stopColor="#0284c7" />
          </linearGradient>

          <linearGradient id="screenGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="50%" stopColor="#0f172a" />
            <stop offset="100%" stopColor="#020617" />
          </linearGradient>

          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="screenGlow">
            <feGaussianBlur stdDeviation="2" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Laptop Base - Body */}
        <g id="laptop-body">
          {/* Main chassis */}
          <rect
            x="30"
            y="120"
            width="240"
            height="180"
            rx="8"
            fill="url(#laptopGradient)"
            filter="url(#glow)"
          />

          {/* Inner shadow for depth */}
          <rect
            x="32"
            y="122"
            width="236"
            height="176"
            rx="6"
            fill="rgba(0,0,0,0.2)"
          />

          {/* Keyboard area */}
          <g id="keyboard-part" opacity="0.6" style={{ transition: "opacity 0.8s ease" }}>
            <rect x="40" y="135" width="220" height="140" rx="4" fill="#1a1a2e" />

            {/* Keyboard keys pattern */}
            <g fill="#0ea5e9" opacity="0.4">
              <rect x="50" y="145" width="14" height="14" rx="2" />
              <rect x="70" y="145" width="14" height="14" rx="2" />
              <rect x="90" y="145" width="14" height="14" rx="2" />
              <rect x="110" y="145" width="14" height="14" rx="2" />
              <rect x="130" y="145" width="14" height="14" rx="2" />

              <rect x="50" y="165" width="14" height="14" rx="2" />
              <rect x="70" y="165" width="14" height="14" rx="2" />
              <rect x="90" y="165" width="14" height="14" rx="2" />
              <rect x="110" y="165" width="14" height="14" rx="2" />
              <rect x="130" y="165" width="14" height="14" rx="2" />

              <rect x="50" y="185" width="14" height="14" rx="2" />
              <rect x="70" y="185" width="14" height="14" rx="2" />
              <rect x="90" y="185" width="14" height="14" rx="2" />
              <rect x="110" y="185" width="14" height="14" rx="2" />
              <rect x="130" y="185" width="14" height="14" rx="2" />
            </g>

            {/* Trackpad */}
            <rect x="110" y="255" width="80" height="50" rx="3" fill="#0ea5e9" opacity="0.3" />
          </g>

          {/* Ports on side */}
          <g id="port-part" opacity="0.5" style={{ transition: "opacity 0.8s ease" }}>
            <circle cx="275" cy="200" r="6" fill="#0ea5e9" filter="url(#glow)" />
            <circle cx="275" cy="230" r="6" fill="#06b6d4" filter="url(#glow)" />
            <circle cx="275" cy="260" r="6" fill="#0284c7" filter="url(#glow)" />

            {/* Port indicators */}
            <text x="268" y="205" fontSize="8" fill="#0ea5e9" opacity="0.7">
              USB
            </text>
            <text x="268" y="235" fontSize="8" fill="#06b6d4" opacity="0.7">
              USB-C
            </text>
            <text x="268" y="265" fontSize="8" fill="#0284c7" opacity="0.7">
              HDMI
            </text>
          </g>
        </g>

        {/* Screen - Lid */}
        <g id="laptop-screen">
          {/* Bezel */}
          <rect
            x="45"
            y="40"
            width="210"
            height="120"
            rx="6"
            fill="#1a1a2e"
            filter="url(#glow)"
          />

          {/* Screen display area */}
          <g id="screen-part" opacity="0.7" style={{ transition: "opacity 0.8s ease, filter 0.8s ease" }}>
            <defs>
              <pattern id="scanlines" x="0" y="0" width="4" height="2" patternUnits="userSpaceOnUse">
                <line x1="0" y1="0" x2="0" y2="2" stroke="#0ea5e9" strokeWidth="1" opacity="0.1" />
              </pattern>
            </defs>

            <rect
              x="50"
              y="45"
              width="200"
              height="110"
              rx="4"
              fill="url(#screenGradient)"
              filter="url(#screenGlow)"
            />

            {/* Screen content - AI visualization */}
            <g filter="url(#screenGlow)">
              {/* Lines of code visualization */}
              <line x1="60" y1="60" x2="230" y2="60" stroke="#0ea5e9" strokeWidth="1" opacity="0.8" />
              <line x1="60" y1="70" x2="200" y2="70" stroke="#06b6d4" strokeWidth="1" opacity="0.6" />
              <line x1="60" y1="80" x2="220" y2="80" stroke="#0ea5e9" strokeWidth="1" opacity="0.5" />
              <line x1="60" y1="90" x2="210" y2="90" stroke="#06b6d4" strokeWidth="1" opacity="0.7" />
              <line x1="60" y1="100" x2="190" y2="100" stroke="#0ea5e9" strokeWidth="1" opacity="0.6" />
              <line x1="60" y1="110" x2="225" y2="110" stroke="#06b6d4" strokeWidth="1" opacity="0.5" />
              <line x1="60" y1="120" x2="215" y2="120" stroke="#0ea5e9" strokeWidth="1" opacity="0.8" />
              <line x1="60" y1="130" x2="205" y2="130" stroke="#06b6d4" strokeWidth="1" opacity="0.6" />

              {/* Animated cursor blink */}
              <rect
                x="240"
                y="130"
                width="2"
                height="10"
                fill="#0ea5e9"
                opacity="0.8"
              >
                <animate
                  attributeName="opacity"
                  values="0.8;0;0.8"
                  dur="1s"
                  repeatCount="indefinite"
                />
              </rect>
            </g>

            {/* Scanlines overlay */}
            <rect
              x="50"
              y="45"
              width="200"
              height="110"
              fill="url(#scanlines)"
              opacity="0.1"
            />
          </g>

          {/* Apple/Logo area */}
          <circle cx="150" cy="155" r="8" fill="#0ea5e9" opacity="0.6" filter="url(#glow)" />
        </g>

        {/* Hinge - connecting screen to body */}
        <rect x="100" y="115" width="100" height="8" rx="2" fill="#0284c7" opacity="0.5" />

        {/* AI Status indicators */}
        <g id="ai-indicators">
          {/* Status lights */}
          <circle cx="70" cy="155" r="3" fill="#0ea5e9" filter="url(#glow)">
            <animate attributeName="opacity" values="0.5;1;0.5" dur="2s" repeatCount="indefinite" />
          </circle>
          <circle cx="85" cy="155" r="3" fill="#06b6d4" filter="url(#glow)">
            <animate attributeName="opacity" values="0.5;1;0.5" dur="2.5s" repeatCount="indefinite" />
          </circle>
          <circle cx="100" cy="155" r="3" fill="#0284c7" filter="url(#glow)">
            <animate attributeName="opacity" values="0.5;1;0.5" dur="2.2s" repeatCount="indefinite" />
          </circle>

          {/* Activity pulses */}
          <circle
            cx="150"
            cy="200"
            r="4"
            fill="none"
            stroke="#0ea5e9"
            strokeWidth="1"
            opacity="0.6"
          >
            <animate attributeName="r" values="4;12;4" dur="2s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.6;0;0.6" dur="2s" repeatCount="indefinite" />
          </circle>
        </g>
      </svg>

      {/* Labels that appear on section change */}
      <div className="absolute bottom-0 left-0 right-0 text-center">
        <p className="text-xs font-mono text-cyan-400 opacity-0 transition-opacity duration-500">
          Scroll to explore
        </p>
      </div>
    </div>
  );
}
