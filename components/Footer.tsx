export default function Footer() {
  return (
    <footer className="py-8 border-t border-zinc-900">
      <div className="max-w-6xl mx-auto px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-zinc-600 font-mono">
        <span>
          <span className="text-zinc-700">{"<"}</span>
          <span className="text-cyan-500/50">TJ</span>
          <span className="text-zinc-700">{"/>"}</span>
          {"  "}Tushar Jaiswal
        </span>
        <span>Built with Tailwind CSS</span>
      </div>
    </footer>
  );
}
