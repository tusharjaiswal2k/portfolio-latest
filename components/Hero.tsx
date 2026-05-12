"use client";
import { useEffect, useState } from "react";
import { Mail, Github, Linkedin, MapPin } from "lucide-react";

const roles = [
  "Backend Software Engineer",
  "Distributed Systems Builder",
  "Node.js / NestJS Developer",
  "Microservices Architect",
];

export default function Hero() {
  const [idx, setIdx] = useState(0);
  const [text, setText] = useState("");
  const [typing, setTyping] = useState(true);
  const [charI, setCharI] = useState(0);

  useEffect(() => {
    const word = roles[idx];
    if (typing) {
      if (charI < word.length) {
        const t = setTimeout(() => { setText(word.slice(0, charI + 1)); setCharI(charI + 1); }, 60);
        return () => clearTimeout(t);
      }
      const t = setTimeout(() => setTyping(false), 1800);
      return () => clearTimeout(t);
    } else {
      if (charI > 0) {
        const t = setTimeout(() => { setText(word.slice(0, charI - 1)); setCharI(charI - 1); }, 28);
        return () => clearTimeout(t);
      }
      setIdx((i) => (i + 1) % roles.length);
      setTyping(true);
    }
  }, [charI, typing, idx]);

  return (
    <section id="hero" className="min-h-screen flex flex-col justify-center">
      <div className="max-w-6xl mx-auto px-8 py-24">

        {/* Badge */}
        <div className="fu inline-flex items-center gap-2 text-xs font-medium text-cyan-400 bg-cyan-400/10 border border-cyan-400/20 rounded-full px-3 py-1 mb-8">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
          Available for Backend / Full-Stack Roles
        </div>

        {/* Name */}
        <h1 className="fu fu1 text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-tight mb-3">
          Hi, I&apos;m{" "}
          <span className="grad">Tushar Jaiswal</span>
        </h1>

        {/* Typewriter */}
        <div className="fu fu2 h-9 flex items-center mb-5">
          <span className="font-mono text-lg text-zinc-300">
            {text}<span className="cursor text-cyan-400">_</span>
          </span>
        </div>

        {/* Description */}
        <p className="fu fu3 text-zinc-400 text-base sm:text-lg leading-relaxed max-w-3xl mb-6">
          4 years of professional experience designing and delivering scalable distributed systems,
          high-performance APIs, and event-driven microservices across production-grade backend infrastructure.
        </p>

        {/* Location */}
        <div className="fu fu4 flex items-center gap-1.5 text-sm text-zinc-500 mb-10">
          <MapPin size={13} className="text-cyan-500" />
          Faridabad, Haryana, India
        </div>

        {/* ── Buttons ──────────────────────────────────────────────────────
            Mobile  : all children stretch to full width (items-stretch)
            Desktop : all in one row (sm:flex-row sm:items-center)
        ─────────────────────────────────────────────────────────────── */}
        <div className="fu fu5 flex flex-col items-stretch sm:flex-row sm:items-center gap-3">

          <a
            href="mailto:tusharjaiswal2k@gmail.com"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-cyan-400 text-black font-semibold text-sm hover:bg-cyan-300 transition-colors"
          >
            <Mail size={15} /> Get in Touch
          </a>

          <a
            href="#projects"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg border border-zinc-700 text-zinc-300 text-sm font-medium hover:border-zinc-500 hover:text-white transition-colors"
          >
            View Projects
          </a>

          {/* Icon row — always inline, never stretched */}
          <div className="flex items-center gap-2 sm:ml-1">
            <a
              href="https://github.com/tusharjaiswal2k"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex items-center justify-center w-10 h-10 rounded-lg border border-zinc-700 text-zinc-400 hover:text-white hover:border-zinc-500 transition-colors"
            >
              <Github size={17} />
            </a>
            <a
              href="https://www.linkedin.com/in/tushar-jaiswal-a231871b6/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex items-center justify-center w-10 h-10 rounded-lg border border-zinc-700 text-zinc-400 hover:text-cyan-400 hover:border-cyan-500/50 transition-colors"
            >
              <Linkedin size={17} />
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
