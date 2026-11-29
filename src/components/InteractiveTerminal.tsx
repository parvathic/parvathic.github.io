"use client";

import { useState, useRef, useEffect } from "react";

interface Line {
  type: "input" | "output";
  text: string;
}

const COMMANDS: Record<string, string[]> = {
  help: [
    "Available commands:",
    "  about       - Who am I",
    "  skills      - Technical expertise",
    "  projects    - Featured work",
    "  experience  - Career timeline",
    "  contact     - Get in touch",
    "  education   - Academic background",
    "  clear       - Clear terminal",
    "  help        - Show this message",
  ],
  about: [
    "Senior Backend Software Engineer @ Broadcom",
    "7+ years building enterprise systems at scale.",
    "Previously Cloud SRE @ VMware.",
    "",
    "Leading the Risk Scorecard, which gates every",
    "Broadcom release on SAST, SCA, SBOM, and other",
    "security checks. I also build agentic CI/CD",
    "remediation tooling with MCP.",
  ],
  skills: [
    "Languages: Python | Go | TypeScript | SQL",
    "Backend:   Django | Flask | FastAPI | RabbitMQ | Celery",
    "Data:      PostgreSQL | MySQL | MariaDB",
    "Infra:     Kubernetes (VKS) | Docker | Ansible",
    "CI/CD:     GitHub Actions | Jenkins | PyTest",
    "Observe:   Prometheus | Grafana",
    "AI:        MCP | Claude Code | Codex | Cursor | Goose",
  ],
  projects: [
    "The Time Shelf - Personal Project",
    "  A 3D bookshelf of my reading life: FastAPI backend,",
    "  local LLM tagging + embeddings, hybrid search, and",
    "  a collaborative-filtering recommender.",
    "  Live: time-shelf.fly.dev",
    "",
    'Type "open projects" to scroll to details.',
  ],
  experience: [
    "Senior Software Engineer    | Broadcom  | 2023 - Now",
    "Cloud Site Reliability Eng. | VMware    | 2019 - 2023",
    "Graduate Teaching Assistant | SJSU      | 2018 - 2019",
    "",
    'Type "open experience" to scroll to details.',
  ],
  education: [
    "M.S. Electrical Engineering - San Jose State University",
    "  (2017 - 2019)",
    "",
    "B.E. Electronics & Comm. - Birla Institute of Technology, Oman",
    "  (2013 - 2017)",
  ],
  contact: [
    "Email:    parvathi.schandrasekhar@gmail.com",
    "Location: San Jose, CA",
    "",
    'Type "open contact" to scroll to the contact section.',
  ],
};

const WELCOME = [
  "Welcome to Parvathi Chandrasekhar's portfolio.",
  'Type "help" for available commands.',
  "",
];

export default function InteractiveTerminal() {
  const [lines, setLines] = useState<Line[]>(
    WELCOME.map((text) => ({ type: "output", text }))
  );
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const container = scrollRef.current;
    if (container) {
      container.scrollTop = container.scrollHeight;
    }
  }, [lines]);

  const handleCommand = (cmd: string) => {
    const trimmed = cmd.trim().toLowerCase();
    const newLines: Line[] = [
      ...lines,
      { type: "input", text: trimmed },
    ];

    if (trimmed === "clear") {
      setLines([]);
      setInput("");
      return;
    }

    if (trimmed.startsWith("open ")) {
      const section = trimmed.replace("open ", "");
      const el = document.getElementById(section);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
        newLines.push({ type: "output", text: `Navigating to ${section}...` });
      } else {
        newLines.push({
          type: "output",
          text: `Section "${section}" not found. Try: about, skills, projects, experience, contact`,
        });
      }
    } else if (COMMANDS[trimmed]) {
      for (const line of COMMANDS[trimmed]) {
        newLines.push({ type: "output", text: line });
      }
    } else if (trimmed === "") {
      // nothing
    } else {
      newLines.push({
        type: "output",
        text: `command not found: ${trimmed}. Type "help" for available commands.`,
      });
    }

    newLines.push({ type: "output", text: "" });
    setLines(newLines);
    setInput("");
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleCommand(input);
    }
  };

  return (
    <div
      className="card-surface border border-card-border rounded-lg overflow-hidden w-full max-w-2xl"
      onClick={() => inputRef.current?.focus()}
    >
      <div className="flex items-center gap-2 px-4 py-2.5 border-b border-card-border">
        <div className="w-3 h-3 rounded-full bg-terminal-red" />
        <div className="w-3 h-3 rounded-full bg-terminal-yellow" />
        <div className="w-3 h-3 rounded-full bg-terminal-green" />
        <span className="ml-2 font-mono text-xs text-muted">
          parvathi@portfolio ~ zsh
        </span>
      </div>

      <div ref={scrollRef} className="p-4 h-96 overflow-y-auto font-mono text-sm">
        {lines.map((line, i) => (
          <div key={i} className="leading-6">
            {line.type === "input" ? (
              <span>
                <span className="text-terminal-green">$</span>{" "}
                <span className="text-foreground">{line.text}</span>
              </span>
            ) : (
              <span className="text-muted">{line.text || " "}</span>
            )}
          </div>
        ))}

        <div className="flex items-center leading-6">
          <span className="text-terminal-green">$</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-1 ml-2 bg-transparent outline-none text-foreground font-mono text-sm caret-accent"
            spellCheck={false}
            autoComplete="off"
          />
        </div>
      </div>
    </div>
  );
}
