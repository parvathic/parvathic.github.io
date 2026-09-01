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
              I&apos;m a backend and cloud infrastructure engineer based in
              San Jose, CA, with over six years of experience shipping
              production systems at scale. At Broadcom (formerly VMware), I
              architect enterprise Python backends used by thousands of
              employees, build agentic AI workflows powered by LLMs and
              Model Context Protocol (MCP), and work with the CI/CD pipelines
              that keep it all moving.
            </p>
            <p>
              Before that, I spent three years as a Cloud Site Reliability
              Engineer at VMware, where I built and operated private cloud
              infrastructure supporting thousands of virtual machines &mdash;
              from Prometheus observability stacks and Ansible automation to
              self-remediating Python workflows that kept services running
              without human intervention.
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
