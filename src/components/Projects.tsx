import { FolderGit2, BookOpen, ExternalLink } from "lucide-react";
import TiltCard from "./TiltCard";
import Reveal from "./Reveal";

const featured = {
  title: "The Time Shelf",
  context: "Personal Project",
  live: "https://time-shelf.fly.dev/",
  description:
    "A 3D bookshelf of everything I've read — spine thickness shows how long a book took me, and zooming out sorts the shelf into a genre river through time. Three.js renders the room; a FastAPI backend syncs my Goodreads library and powers search and recommendations with self-hosted models, no third-party AI APIs.",
  highlights: [
    "Hybrid search engine: weighted keyword matching with IDF scoring, typo tolerance (Damerau-Levenshtein), and fzf-style subsequence ranking, backed by semantic search over local Ollama embeddings",
    "LLM tagging pipeline with a controlled vocabulary — a local 7B model tags every book, with content-hash caching in SQLite so only changed books are ever reprocessed",
    "Two-stage recommender: item-item collaborative filtering over 15M+ ratings from two public corpora, an LLM-as-judge relevance pass, and series-aware picks that point to your first unread installment",
    "Production-shaped backend: scheduled background sync with automatic retry, stateless HMAC-cookie auth (HttpOnly, no session table), response caching, and Docker deployment",
  ],
  tags: [
    "Python",
    "FastAPI",
    "SQLite",
    "Three.js",
    "Ollama",
    "Embeddings",
    "Recommender Systems",
    "Docker",
  ],
};

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-3xl mx-auto">
        <Reveal>
          <div className="flex items-center gap-3 mb-4">
            <FolderGit2 size={20} className="text-accent" />
            <h2 className="font-mono text-xl text-accent">projects</h2>
            <div className="flex-1 h-px bg-card-border" />
          </div>
          <p className="text-sm text-muted mb-12">
            What I build outside work &mdash; where I own the whole stack,
            from the database to the pixels.
          </p>
        </Reveal>

        <Reveal>
          <TiltCard className="card-surface border border-card-border rounded-lg">
            <div className="p-6">
              <div className="flex items-start justify-between mb-1">
                <div className="flex items-center gap-2">
                  <BookOpen size={18} className="text-accent" />
                  <h3 className="font-semibold text-lg text-foreground">
                    {featured.title}
                  </h3>
                </div>
                <a
                  href={featured.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative z-10 flex items-center gap-1.5 px-3 py-1 rounded-md font-mono text-xs border border-accent/40 bg-accent/10 text-accent hover:bg-accent/20 hover:border-accent transition-all"
                >
                  live site
                  <ExternalLink size={12} />
                </a>
              </div>

              <p className="font-mono text-xs text-accent/70 mb-3">
                {featured.context}
              </p>

              <p className="text-sm text-muted leading-relaxed mb-4">
                {featured.description}
              </p>

              <ul className="space-y-2 mb-5">
                {featured.highlights.map((point, i) => (
                  <li
                    key={i}
                    className="text-sm text-muted leading-relaxed flex gap-2"
                  >
                    <span className="text-accent shrink-0 font-mono">&gt;</span>
                    {point}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2">
                {featured.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono text-xs px-2 py-0.5 text-accent/80 bg-accent/5 rounded"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </TiltCard>
        </Reveal>
      </div>
    </section>
  );
}
