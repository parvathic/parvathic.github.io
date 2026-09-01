export default function Footer() {
  return (
    <footer className="py-8 px-6 border-t border-card-border">
      <div className="max-w-3xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-mono text-xs text-muted">
          <span className="text-terminal-green">$</span> echo &quot;Built with Next.js &amp; Tailwind CSS&quot;
        </p>
        <p className="font-mono text-xs text-muted">
          &copy; {new Date().getFullYear()} Parvathi Chandrasekhar
        </p>
      </div>
    </footer>
  );
}
