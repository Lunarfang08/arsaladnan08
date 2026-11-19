import { Download, Github, Linkedin, Mail } from "lucide-react";

const navigation = [
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
];

const connections = [
  { name: "GitHub", href: "https://github.com/Lunarfang08/", icon: Github },
  { name: "LinkedIn", href: "https://linkedin.com/in/arsaladnan", icon: Linkedin },
  { name: "Email", href: "mailto:arsaladnan07@gmail.com", icon: Mail },
];

export function FooterSection() {
  return (
    <footer className="relative isolate overflow-hidden bg-background px-6 pt-12 lg:px-12">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-200/40 to-transparent" />
      <div aria-hidden="true" className="pointer-events-none absolute -top-48 left-1/2 -z-10 h-80 w-[700px] -translate-x-1/2 rounded-full bg-violet-500/10 blur-[100px]" />

      <div className="mx-auto max-w-[1304px]">
        <div className="grid gap-12 py-8 md:grid-cols-2 lg:grid-cols-[1.5fr_0.7fr_0.8fr_1fr] lg:gap-10 lg:py-12">
          <div>
            <a href="#" aria-label="Arsal Adnan — back to top" className="inline-flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl border border-cyan-200/25 bg-cyan-200/5 font-mono text-sm text-cyan-200">AA</span>
              <span className="font-display text-xl tracking-tight text-foreground">Arsal Adnan<span className="text-cyan-200">.</span></span>
            </a>
            <p className="mt-5 max-w-xs text-base leading-relaxed text-foreground/65">
              Turning complex problems into intelligent systems and thoughtful digital experiences.
            </p>
            <p className="mt-5 font-mono text-xs tracking-wider text-foreground/40">AI ENGINEERING / FULL-STACK DEVELOPMENT</p>
          </div>

          <nav aria-label="Footer navigation">
            <h2 className="mb-5 font-mono text-xs uppercase tracking-[0.18em] text-foreground/45">Explore</h2>
            <ul className="space-y-3">
              {navigation.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-base text-foreground/70 transition-colors hover:text-cyan-200">{link.name}</a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Connect with Arsal">
            <h2 className="mb-5 font-mono text-xs uppercase tracking-[0.18em] text-foreground/45">Connect</h2>
            <ul className="space-y-3">
              {connections.map(({ name, href, icon: Icon }) => (
                <li key={name}>
                  <a href={href} target={href.startsWith("https:") ? "_blank" : undefined} rel={href.startsWith("https:") ? "noopener noreferrer" : undefined} className="inline-flex items-center gap-3 text-base text-foreground/70 transition-colors hover:text-cyan-200">
                    <Icon aria-hidden="true" className="h-4 w-4 text-foreground/40" />{name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <a href="/ARSAL_RESUME.pdf" download="Arsal-Adnan-CV.pdf" className="group flex flex-col justify-between gap-6 rounded-2xl border border-foreground/10 bg-gradient-to-br from-violet-500/10 to-cyan-400/5 p-5 transition-colors hover:border-cyan-200/40 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-200">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-violet-300">Take a closer look</span>
            <span className="flex items-end justify-between gap-4">
              <span><span className="block text-lg font-medium text-foreground">My experience,<br />in one document.</span><span className="mt-2 block text-sm text-foreground/50">Download CV · PDF</span></span>
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-cyan-200/20 text-cyan-200 transition-colors group-hover:bg-cyan-200 group-hover:text-slate-950"><Download aria-hidden="true" className="h-4 w-4" /></span>
            </span>
          </a>
        </div>

        <div aria-hidden="true" className="pointer-events-none select-none overflow-hidden pt-6 text-center font-display text-[clamp(3.5rem,13vw,11rem)] leading-none tracking-[-0.06em] text-transparent bg-gradient-to-b from-foreground/20 to-foreground/[0.02] bg-clip-text">
          ARSAL ADNAN
        </div>
        <div className="relative mt-6 flex flex-col items-center justify-between gap-4 border-t border-foreground/10 py-6 text-sm text-foreground/45 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} Arsal Adnan</p>
          <span className="font-mono text-xs">Built with curiosity. Refined with care.</span>
          <a href="#" className="inline-flex items-center gap-2 text-foreground/65 transition-colors hover:text-cyan-200">Back to top</a>
        </div>
      </div>
    </footer>
  );
}
