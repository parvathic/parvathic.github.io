import { Terminal } from "lucide-react";
import Reveal from "./Reveal";

export default function About() {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-3xl mx-auto">
        <Reveal>
        <div className="flex items-center gap-3 mb-8">
          <Terminal size={20} className="text-accent" />
          <h2 className="font-mono text-xl text-accent">about</h2>
          <div className="flex-1 h-px bg-card-border" />
        </div>

        <div className="card-surface border border-card-border rounded-lg p-6">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-3 h-3 rounded-full bg-terminal-red" />
            <div className="w-3 h-3 rounded-full bg-terminal-yellow" />
            <div className="w-3 h-3 rounded-full bg-terminal-green" />
            <span className="ml-2 font-mono text-xs text-muted">about.md</span>
          </div>

          <div className="font-mono text-sm leading-7 text-muted space-y-4">
            <p>
              Senior software engineer with 7+ years building backend systems
              in Python and Django, from private-cloud SRE to company-wide
              release security tooling. Currently leading development of the
              Risk Scorecard, which gates Broadcom releases on SAST, SCA,
              SBOM, and other security checks.
            </p>
            <p>
              I hold a Master&apos;s in Electrical Engineering from San Jose
              State University and a Bachelor&apos;s in Electronics &amp;
              Communication Engineering from Birla Institute of Technology
              &mdash; a foundation that shaped how I think about systems,
              from low-level infrastructure up through the application layer.
            </p>
          </div>
        </div>
        </Reveal>
      </div>
    </section>
  );
}
