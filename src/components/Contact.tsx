import { Send, Mail } from "lucide-react";
import Reveal from "./Reveal";

function LinkedinIcon({ size = 20 }: { size?: number }) {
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

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-3xl mx-auto text-center">
        <Reveal>
        <div className="flex items-center gap-3 mb-12 justify-center">
          <Send size={20} className="text-accent" />
          <h2 className="font-mono text-xl text-accent">contact</h2>
        </div>

        <div className="card-surface border border-card-border rounded-lg p-8 max-w-lg mx-auto">
          <div className="flex items-center gap-2 mb-6 justify-center">
            <div className="w-3 h-3 rounded-full bg-terminal-red" />
            <div className="w-3 h-3 rounded-full bg-terminal-yellow" />
            <div className="w-3 h-3 rounded-full bg-terminal-green" />
          </div>

          <div className="font-mono text-sm text-muted mb-6">
            <p className="mb-2">
              <span className="text-terminal-green">$</span> echo
              &quot;Let&apos;s build something together&quot;
            </p>
            <p className="text-foreground">Let&apos;s build something together</p>
          </div>

          <p className="text-muted mb-8 text-sm">
            I&apos;m always open to discussing new challenges in backend
            engineering, cloud infrastructure, AI agents, or opportunities
            to collaborate on impactful work. Based in San Jose, CA.
          </p>

          <div className="flex items-center justify-center gap-4">
            <a
              href="mailto:parvathi.schandrasekhar@gmail.com"
              className="flex items-center gap-2 px-5 py-2.5 bg-accent text-background rounded-md font-mono text-sm font-medium hover:bg-accent/90 transition-colors"
            >
              <Mail size={16} />
              say hello
            </a>
          </div>

          <div className="flex items-center justify-center gap-6 mt-8 pt-6 border-t border-card-border">
            <a
              href="https://www.linkedin.com/in/parvathi-chandrasekhar/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted hover:text-accent transition-colors"
              aria-label="LinkedIn"
            >
              <LinkedinIcon size={20} />
            </a>
            <a
              href="mailto:parvathi.schandrasekhar@gmail.com"
              className="text-muted hover:text-accent transition-colors"
              aria-label="Email"
            >
              <Mail size={20} />
            </a>
          </div>
        </div>
        </Reveal>
      </div>
    </section>
  );
}
