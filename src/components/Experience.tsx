import { Briefcase } from "lucide-react";
import Reveal from "./Reveal";

const experiences = [
  {
    role: "Senior Software Engineer",
    company: "Broadcom",
    location: "San Jose, CA",
    period: "Nov 2023 - Present",
    points: [
      "Design, implement, and support enterprise-grade Django and Flask backend applications built on microservices and RabbitMQ messaging, used by thousands of Broadcom employees and serving up to 50,000 requests per day",
      "Lead and plan releases, including large-scale features re-architecting backend applications on VMware Kubernetes Service (VKS) to support scaling, cutting latency by 55%",
      "Build agentic AI workflows and LLM \"Skills\" with guardrails against context injection, integrating Model Context Protocol (MCP) to standardize how agents ingest context and interact with external tools",
      "Designed an agentic orchestrator platform in Quart with Google Vertex AI that scaffolds, configures, and maintains CI/CD pipelines and automates source-code remediation",
      "Developed an LLM-powered chatbot integrated with Google Chat, enabling users to trigger and run complete workflows locally on their development machines",
      "Design GitHub Actions and Jenkins CI/CD pipelines across internal applications, including automated Python test suites (PEP8) with code coverage and quality gates",
    ],
  },
  {
    role: "Cloud Site Reliability Engineer",
    company: "VMware",
    location: "Palo Alto, CA",
    period: "Aug 2019 - Oct 2023",
    points: [
      "Built Python library extensions on VMware SDKs (pyVmomi, pyVcloud) to speed up lookups and extend SDK functionality",
      "Led global smart-alerting and monitoring initiatives for the private cloud, implementing CI/CD infrastructure monitoring in Python and Go and developing self-remediating Python workflows",
      "Developed Python integrations and webhooks for Jira Service Desk, Jira Insight DB, StackStorm, and BigPanda",
      "Built Ansible modules and playbooks to deploy Prometheus data collectors, feed Grafana dashboards, and power an end-to-end SDDC-build CI/CD process on the full VMware cloud stack",
      "Built, administered, and supported a private cloud of thousands of virtual machines managed by vCloud Director, vCenter, ESXi, and NSX",
    ],
  },
  {
    role: "Graduate Teaching Assistant",
    company: "SJSU",
    location: "San Jose, CA",
    period: "Feb 2018 - May 2019",
    points: [
      "Developed labs and assignments for two graduate networking courses; Wireshark labs raised overall student scores by 20%",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6 bg-card/30">
      <div className="max-w-3xl mx-auto">
        <Reveal>
          <div className="flex items-center gap-3 mb-12">
            <Briefcase size={20} className="text-accent" />
            <h2 className="font-mono text-xl text-accent">experience</h2>
            <div className="flex-1 h-px bg-card-border" />
          </div>
        </Reveal>

        <div className="relative">
          <div className="absolute left-[7px] top-2 bottom-2 w-px bg-card-border" />

          <div className="space-y-10">
            {experiences.map((exp) => (
              <Reveal key={exp.period}>
              <div className="relative pl-8">
                <div className="absolute left-0 top-2 w-[15px] h-[15px] rounded-full border-2 border-accent bg-background" />

                <div className="mb-1">
                  <h3 className="font-semibold text-foreground">{exp.role}</h3>
                  <div className="flex flex-wrap items-center gap-2 font-mono text-sm">
                    <span className="text-accent">{exp.company}</span>
                    <span className="text-card-border">|</span>
                    <span className="text-muted">{exp.location}</span>
                    <span className="text-card-border">|</span>
                    <span className="text-muted">{exp.period}</span>
                  </div>
                </div>

                <ul className="mt-3 space-y-2">
                  {exp.points.map((point, i) => (
                    <li
                      key={i}
                      className="text-sm text-muted leading-relaxed flex gap-2"
                    >
                      <span className="text-accent shrink-0 font-mono">
                        &gt;
                      </span>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
