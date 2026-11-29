import { Briefcase } from "lucide-react";
import Reveal from "./Reveal";

const experiences = [
  {
    role: "Senior Software Engineer",
    company: "Broadcom",
    location: "San Jose, CA",
    period: "Nov 2023 - Present",
    summary:
      "Lead developer on the Risk Scorecard, the security-compliance gate every Broadcom release must pass, and on agentic tooling that automates CI/CD remediation for engineering teams.",
    points: [
      "Own end-to-end design and development of enterprise Django and Flask backend services — API specs and contracts, server-side logic, and system design — used by thousands of Broadcom employees, with peaks of up to 50,000 requests per day",
      "Lead development of the Risk Scorecard's scoring and gating logic, evaluating every release against SAST, SCA, SBOM, SCM, and artifact-management checks with granular per-check results",
      "Design relational database schemas via ORM and author end-to-end integration test suites; gate every release through CI/CD (GitHub Actions, Jenkins) with code coverage and quality checks",
      "Build and co-own supporting microservices communicating over RabbitMQ, integrated into the broader application architecture",
      "Lead release management, maintenance, and scaling of backend systems, including re-designing key microservice components on VMware Kubernetes Service (VKS) and adding horizontal auto-scaling driven by peak-load metrics, cutting latency by 50%",
      "Provide production support for critical issues, joining on-call rotations to triage and resolve customer-impacting incidents",
      "Develop an agentic orchestrator platform (Quart, Google Vertex AI, MCP) that automates CI/CD pipeline scaffolding and source-code remediation for engineering teams",
      "Built an LLM-powered chatbot integrated with Google Chat, letting users trigger and run complete workflows locally on their development machines",
    ],
  },
  {
    role: "Cloud Site Reliability Engineer",
    company: "VMware",
    location: "Palo Alto, CA",
    period: "Aug 2019 - Oct 2023",
    summary:
      "Built a monitoring suite of Prometheus servers with Python and Go collectors and exporters for a global private cloud of thousands of virtual machines (vCloud Director, vCenter, ESXi, NSX).",
    points: [
      "Built Python library extensions on VMware SDKs (pyVmomi, pyVcloud) to speed up lookups and extend SDK functionality",
      "Led global smart-alerting and monitoring initiatives for the private cloud — built Prometheus/Grafana dashboards and data visualizations in Python and Go, and developed self-remediating workflows to improve operational stability",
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
    summary: undefined as string | undefined,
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

                {exp.summary && (
                  <p className="mt-3 text-sm italic text-muted leading-relaxed">
                    {exp.summary}
                  </p>
                )}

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
