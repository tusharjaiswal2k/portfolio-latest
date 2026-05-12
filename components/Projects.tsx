"use client";
import { useReveal } from "./hooks/useReveal";
import { ExternalLink, Zap, Plane } from "lucide-react";

const projects = [
  {
    name:     "KwikEngage",
    sub:      "Multi-Channel Customer Engagement Platform",
    org:      "Primathon (Gokwik)",
    url:      "https://app.kwikengage.ai",
    period:   "Aug 2025 – Present",
    icon:     <Zap size={18} className="text-cyan-400" />,
    iconBg:   "bg-cyan-400/10 border-cyan-400/20",
    accent:   "text-cyan-400",
    tagCls:   "text-cyan-300 bg-cyan-400/10 border-cyan-400/20",
    metrics:  [{ v: "+25%", l: "Agent Productivity" }, { v: "−40%", l: "Resolution Time" }, { v: "−90%", l: "Billing Errors" }],
    bullets: [
      "Built chat intelligence features and internal tooling, boosting agent productivity by ~25%.",
      "Developed Chat ID-based retrieval and debugging tools — −40% issue resolution time, −30% manual effort.",
      "Enhanced billing workflows — reduced discrepancies by ~90%.",
    ],
    tags: ["Node.js", "NestJS", "Kafka", "ClickHouse", "PostgreSQL", "Redis", "AWS"],
  },
  {
    name:     "DCIS v2",
    sub:      "Drone Command & Intelligence System",
    org:      "TSAW Drones",
    url:      "https://pilot.tsaw.tech",
    period:   "Jul 2023 – Nov 2024",
    icon:     <Plane size={18} className="text-violet-400" />,
    iconBg:   "bg-violet-400/10 border-violet-400/20",
    accent:   "text-violet-400",
    tagCls:   "text-violet-300 bg-violet-400/10 border-violet-400/20",
    metrics:  [{ v: "−40%", l: "Planning Time" }, { v: "−30%", l: "Collision Risk" }, { v: "−35%", l: "Response Time" }],
    bullets: [
      "Built collision avoidance, mission planning, and automated flight booking — −40% planning time.",
      "Improved flight safety and execution rate: −30% collision risk, +25% mission success rate.",
      "Developed real-time tracking and monitoring — reduced incident response time by ~35%.",
    ],
    tags: ["Node.js", "Microservices", "MongoDB", "PostgreSQL", "AWS", "Docker"],
  },
];

export default function Projects() {
  const { ref, visible } = useReveal();

  return (
    <section id="projects" className="py-20 border-t border-zinc-900">
      <div className="max-w-6xl mx-auto px-8">
        <div ref={ref} className={`sr ${visible ? "in" : ""}`}>

          <div className="section-title">
            <span className="font-mono text-cyan-400 text-sm shrink-0">03.</span>
            <h2 className="text-2xl font-bold text-white shrink-0">Projects</h2>
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            {projects.map(p => (
              <div key={p.name} className="flex flex-col rounded-xl border border-zinc-800 bg-zinc-900/40 p-6">

                {/* Header row */}
                <div className="flex items-start justify-between mb-4">
                  <div className={`p-2 rounded-lg border ${p.iconBg}`}>{p.icon}</div>
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-xs font-mono text-zinc-500 hover:text-zinc-300 transition-colors"
                  >
                    <span className="truncate max-w-[130px]">{p.url.replace("https://", "")}</span>
                    <ExternalLink size={10} className="shrink-0" />
                  </a>
                </div>

                <h3 className="text-white font-bold text-lg mb-0.5">{p.name}</h3>
                <p className="text-zinc-500 text-xs mb-1">{p.sub}</p>
                <div className="flex items-center gap-1.5 text-xs font-mono mb-4">
                  <span className={p.accent}>{p.org}</span>
                  <span className="text-zinc-700">·</span>
                  <span className="text-zinc-500">{p.period}</span>
                </div>

                <ul className="space-y-2 flex-1 mb-4">
                  {p.bullets.map((b, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-zinc-400 leading-relaxed">
                      <span className="mt-1.5 w-1 h-1 rounded-full bg-zinc-600 shrink-0" />
                      {b}
                    </li>
                  ))}
                </ul>

                {/* Metrics */}
                <div className="grid grid-cols-3 gap-2 rounded-lg bg-zinc-800/50 p-3 mb-4">
                  {p.metrics.map(m => (
                    <div key={m.l} className="text-center">
                      <div className={`text-base font-bold ${p.accent}`}>{m.v}</div>
                      <div className="text-xs text-zinc-600 leading-tight mt-0.5">{m.l}</div>
                    </div>
                  ))}
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5">
                  {p.tags.map(tag => (
                    <span key={tag} className={`text-xs px-2 py-0.5 rounded border ${p.tagCls}`}>{tag}</span>
                  ))}
                </div>

              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
