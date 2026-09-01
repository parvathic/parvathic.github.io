import { Mail } from "lucide-react";
import InteractiveTerminal from "./InteractiveTerminal";

function LinkedinIcon({ size = 16 }: { size?: number }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-14 overflow-hidden">
      <div className="relative z-10 max-w-3xl w-full mb-10">
        <div className="font-mono text-sm text-muted mb-4 animate-fade-in-up opacity-0">
          <span className="text-terminal-green">guest@portfolio</span>
          <span className="text-muted">:</span>
          <span className="text-terminal-blue">~</span>
          <span className="text-muted">$</span>
          <span className="ml-2 text-foreground">whoami</span>
        </div>

        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tighter mb-5 bg-gradient-to-b from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent animate-fade-in-up opacity-0 delay-100">
          Parvathi
          <br />
          Chandrasekhar
        </h1>

        <h2 className="text-lg sm:text-xl font-mono text-accent mb-6 animate-fade-in-up opacity-0 delay-200">
          Backend & Cloud Infrastructure Engineer
          <span className="animate-blink text-accent">_</span>
        </h2>

        <p className="text-base sm:text-lg text-muted max-w-xl leading-relaxed mb-8 animate-fade-in-up opacity-0 delay-300">
          6+ years building enterprise-grade backends, AI agent workflows, and
          cloud infrastructure at Broadcom & VMware. I design systems that
          thousands of engineers depend on daily and build the automation
          that keeps them running.
        </p>

        <div className="flex items-center gap-4 animate-fade-in-up opacity-0 delay-400">
          <a
            href="https://www.linkedin.com/in/parvathi-chandrasekhar/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 border border-card-border rounded-md font-mono text-sm text-muted hover:text-accent hover:border-accent transition-all"
          >
            <LinkedinIcon size={16} />
            linkedin
          </a>
          <a
            href="mailto:parvathi.schandrasekhar@gmail.com"
            className="flex items-center gap-2 px-4 py-2 border border-card-border rounded-md font-mono text-sm text-muted hover:text-accent hover:border-accent transition-all"
          >
            <Mail size={16} />
            email
          </a>
        </div>

        <div className="mt-10 flex flex-wrap gap-x-10 gap-y-4 animate-fade-in-up opacity-0 delay-500">
          {[
            { value: "6+", label: "years in production" },
            { value: "1000s", label: "daily users served" },
            { value: "1000s", label: "VMs operated" },
          ].map((stat) => (
            <div key={stat.label} className="flex items-baseline gap-2">
              <span className="font-mono text-2xl font-semibold text-accent">
                {stat.value}
              </span>
              <span className="font-mono text-xs uppercase tracking-wider text-muted">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="relative z-10 w-full flex justify-center animate-fade-in-up opacity-0 delay-700">
        <InteractiveTerminal />
      </div>
    </section>
  );
}
