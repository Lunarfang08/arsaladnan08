"use client";

import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef } from "react";

const footerLinks = {
  Navigation: [
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "About", href: "#features" },
    { name: "Experience", href: "#experience" },
  ],
  Connect: [
    { name: "Email", href: "mailto:arsaladnan07@gmail.com" },
    { name: "GitHub", href: "https://github.com/arsaladnan" },
    { name: "LinkedIn", href: "https://linkedin.com/in/arsaladnan" },
    { name: "Portfolio", href: "https://arsaladnan01.vercel.app" },
  ],
  Resources: [
    { name: "Resume", href: "#" },
    { name: "Twitter", href: "#" },
    { name: "Blog", href: "#" },
  ],
};

const socialLinks = [
  { name: "GitHub", href: "https://github.com/arsaladnan" },
  { name: "LinkedIn", href: "https://linkedin.com/in/arsaladnan" },
  { name: "Email", href: "mailto:arsaladnan07@gmail.com" },
];

function AnimatedWaveCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let time = 0;

    const resize = () => {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio;
      canvas.height = canvas.offsetHeight * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    };
    resize();
    window.addEventListener("resize", resize);

    const animate = () => {
      const width = canvas.offsetWidth;
      const height = canvas.offsetHeight;
      ctx.clearRect(0, 0, width, height);

      ctx.strokeStyle = "rgba(100, 200, 150, 0.3)";
      ctx.lineWidth = 1;

      for (let wave = 0; wave < 3; wave++) {
        ctx.beginPath();
        for (let x = 0; x <= width; x += 5) {
          const y =
            height * 0.5 +
            Math.sin(x * 0.01 + time + wave * 0.5) * 30 +
            Math.sin(x * 0.02 + time * 1.5 + wave) * 20;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      time += 0.02;
      animationId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return <canvas ref={canvasRef} className="w-full h-full" />;
}

export function FooterSection() {
  return (
    <footer className="relative bg-black">
      {/* Tech panoramic visualization banner */}
      <div className="relative w-full h-[340px] md:h-[420px] overflow-hidden bg-gradient-to-b from-slate-900 to-black">
        {/* Animated tech landscape */}
        <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="xMidYMid slice" viewBox="0 0 1200 600">
          <defs>
            <linearGradient id="footerGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.8" />
              <stop offset="25%" stopColor="#06b6d4" stopOpacity="0.6" />
              <stop offset="50%" stopColor="#8b5cf6" stopOpacity="0.5" />
              <stop offset="75%" stopColor="#ec4899" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.3" />
            </linearGradient>
          </defs>

          {/* Layered tech mountain/wave visualization */}
          <path d="M 0,400 Q 200,300 400,400 T 800,400 T 1200,400 L 1200,600 L 0,600 Z" 
            fill="url(#footerGradient)" opacity="0.3" />
          
          <path d="M 0,450 Q 150,350 300,450 T 600,450 T 900,450 T 1200,450 L 1200,600 L 0,600 Z" 
            fill="url(#footerGradient)" opacity="0.2" />
          
          <path d="M 0,500 L 100,450 L 200,480 L 300,420 L 400,470 L 500,440 L 600,480 L 700,430 L 800,470 L 900,440 L 1000,475 L 1100,450 L 1200,480 L 1200,600 L 0,600 Z" 
            fill="url(#footerGradient)" opacity="0.15" />

          {/* Glowing data points */}
          <circle cx="200" cy="350" r="5" fill="#0ea5e9" opacity="0.7">
            <animate attributeName="r" values="5;8;5" dur="2s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.7;1;0.7" dur="2s" repeatCount="indefinite" />
          </circle>
          
          <circle cx="500" cy="300" r="5" fill="#8b5cf6" opacity="0.6">
            <animate attributeName="r" values="5;8;5" dur="2.5s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.6;0.9;0.6" dur="2.5s" repeatCount="indefinite" />
          </circle>
          
          <circle cx="800" cy="380" r="5" fill="#ec4899" opacity="0.65">
            <animate attributeName="r" values="5;8;5" dur="2.2s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.65;0.95;0.65" dur="2.2s" repeatCount="indefinite" />
          </circle>
          
          <circle cx="1100" cy="340" r="5" fill="#06b6d4" opacity="0.7">
            <animate attributeName="r" values="5;8;5" dur="2.3s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.7;1;0.7" dur="2.3s" repeatCount="indefinite" />
          </circle>

          {/* Connecting network lines */}
          <line x1="200" y1="350" x2="500" y2="300" stroke="url(#footerGradient)" strokeWidth="1" opacity="0.3" />
          <line x1="500" y1="300" x2="800" y2="380" stroke="url(#footerGradient)" strokeWidth="1" opacity="0.3" />
          <line x1="800" y1="380" x2="1100" y2="340" stroke="url(#footerGradient)" strokeWidth="1" opacity="0.3" />
        </svg>

        {/* Gradient fade overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-black/40" />
      </div>

      {/* Footer content — black background, white text */}
      <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* Main Footer */}
        <div className="py-16 lg:py-20">
          <div className="grid grid-cols-2 md:grid-cols-6 gap-12 lg:gap-8">
            {/* Brand Column */}
            <div className="col-span-2">
              <a href="#" className="inline-flex items-center gap-2 mb-6">
                <span className="text-2xl font-display text-white">ARSAL</span>
                <span className="text-xs text-white/40 font-mono">DEV</span>
              </a>

              <p className="text-white/50 leading-relaxed mb-8 max-w-xs text-sm">
                AI Engineer and Full-Stack Developer building intelligent systems and scalable applications. Let's collaborate on your next project.
              </p>

              {/* Social Links */}
              <div className="flex gap-6">
                {socialLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    className="text-sm text-white/40 hover:text-white transition-colors flex items-center gap-1 group"
                  >
                    {link.name}
                    <ArrowUpRight className="w-3 h-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                  </a>
                ))}
              </div>
            </div>

            {/* Link Columns */}
            {Object.entries(footerLinks).map(([title, links]) => (
              <div key={title}>
                <h3 className="text-sm font-medium text-white mb-6">{title}</h3>
                <ul className="space-y-4">
                  {links.map((link) => (
                    <li key={link.name}>
                      <a
                        href={link.href}
                        className="text-sm text-white/40 hover:text-white transition-colors inline-flex items-center gap-2"
                      >
                        {link.name}
                        {"badge" in link && link.badge && (
                          <span className="text-xs px-2 py-0.5 bg-white text-black rounded-full">
                            {link.badge}
                          </span>
                        )}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-white/30">
            &copy; 2025 Arsal Adnan. All rights reserved.
          </p>

          <div className="flex items-center gap-4 text-sm text-white/30">
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500" />
              Open to opportunities
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
