import { Code, Cloud, Bot } from "lucide-react";
import TiltCard from "./TiltCard";
import Reveal from "./Reveal";

const skillGroups = [
  {
    title: "Backend & APIs",
    icon: Code,
    color: "text-terminal-green",
    skills: [
      "Python",
      "Golang",
      "TypeScript",
      "SQL",
      "Django DRF",
      "Flask",
      "FastAPI",
      "Quart",
      "REST APIs",
      "RabbitMQ",
      "Celery",
      "PostgreSQL",
      "MySQL",
      "MariaDB",
      "PyTest",
    ],
  },
  {
    title: "Cloud & Infrastructure",
    icon: Cloud,
    color: "text-terminal-blue",
    skills: [
      "Kubernetes (VMware VKS)",
      "Docker",
      "vCenter",
      "vCloud Director",
      "NSX-V & NSX-T",
      "VROps",
      "ESXi",
      "Ansible",
      "Prometheus",
      "Grafana",
      "Jenkins",
      "GitHub Actions",
      "CI/CD Pipelines",
    ],
  },
  {
    title: "AI & Automation",
    icon: Bot,
    color: "text-terminal-purple",
    skills: [
      "LLM Agents",
      "Agentic Workflows",
      "Model Context Protocol",
      "LLM Skill Integration",
      "Google Vertex AI",
      "Claude Code",
      "Codex",
      "Cursor",
      "Goose",
      "StackStorm",
      "Self-Remediation",
      "Observability",
      "Schema Migration",
      "pyVmomi",
      "pyVcloud",
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6 bg-card/30">
      <div className="max-w-3xl mx-auto">
        <Reveal>
          <div className="flex items-center gap-3 mb-12">
            <Code size={20} className="text-accent" />
            <h2 className="font-mono text-xl text-accent">skills</h2>
            <div className="flex-1 h-px bg-card-border" />
          </div>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-6">
          {skillGroups.map((group, i) => (
            <Reveal key={group.title} delay={i * 100}>
            <TiltCard
              className="card-surface border border-card-border rounded-lg h-full"
            >
              <div className="p-5">
                <div className="flex items-center gap-2 mb-4">
                  <group.icon size={16} className={group.color} />
                  <h3 className={`font-mono text-sm ${group.color}`}>
                    {group.title}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="font-mono text-xs px-2 py-1 bg-background rounded border border-card-border text-muted hover:text-foreground hover:border-accent/30 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
