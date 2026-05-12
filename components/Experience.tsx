"use client";
import { useReveal } from "./hooks/useReveal";
import { ExternalLink } from "lucide-react";

const jobs = [
  {
    role:     "Software Developer",
    company:  "Primathon (Gokwik)",
    url:      "https://www.gokwik.co",
    period:   "Aug 2025 – Present",
    location: "Gurugram, Haryana",
    accent:   "cyan",
    bullets: [
      "Collaborated on a scaled multi-channel engagement platform (WhatsApp, Instagram, Email, Facebook, RCS) serving 200+ merchants daily.",
      "Improved support efficiency by building Chat ID-based retrieval, streamlining agent workflows.",
      "Achieved ~95% billing accuracy by re-architecting billing, reporting, and alerting systems.",
      "Led PostgreSQL → ClickHouse migration for analytics, offloading 100% query traffic and cutting DB costs by ~40%.",
      "Optimised CDN delivery (CloudFront → Akamai) with caching strategies, reducing latency for high-throughput systems.",
      "Built MCP-based tools to reduce manual CSM effort by ~20% (targeting 90%).",
    ],
    tags: ["Node.js", "NestJS", "Kafka", "ClickHouse", "PostgreSQL", "Redis", "AWS", "Docker"],
  },
  {
    role:     "Software Developer",
    company:  "TSAW Drones",
    url:      "https://tsaw.tech",
    period:   "Mar 2023 – Jan 2025",
    location: "Noida, Uttar Pradesh",
    accent:   "violet",
    bullets: [
      "Built backend services for a drone-based precision agriculture platform — 100+ missions, 10+ concurrent flights.",
      "Designed microservices for mission planning, flight data processing, and analytics — reducing deployment overhead by ~25%.",
      "Developed drone path optimisation, collision avoidance, and real-time telemetry tracking, reducing mission risks by ~20%.",
    ],
    tags: ["Node.js", "Microservices", "MongoDB", "PostgreSQL", "Redis", "AWS", "Docker"],
  },
  {
    role:     "Software Developer",
    company:  "Tech Compiler",
    url:      "",
    period:   "Jan 2022 – Oct 2022",
    location: "Noida, Uttar Pradesh",
    accent:   "zinc",
    bullets: [
      "Improved frontend performance through optimised rendering and state management — 25% increase in user engagement.",
      "Implemented memoisation and caching strategies, reducing API calls by 15%.",
      "Leveraged code-splitting and dead-code elimination to reduce bundle size and improve load time.",
    ],
    tags: ["React.js", "JavaScript", "TypeScript", "Redux"],
  },
];

const accent: Record<string, { dot: string; badge: string; tag: string; border: string }> = {
  cyan:   { dot: "bg-cyan-400",   badge: "text-cyan-400",   tag: "text-cyan-300 bg-cyan-400/10 border-cyan-400/20",    border: "border-l-cyan-500/60"   },
  violet: { dot: "bg-violet-400", badge: "text-violet-400", tag: "text-violet-300 bg-violet-400/10 border-violet-400/20", border: "border-l-violet-500/60" },
  zinc:   { dot: "bg-zinc-400",   badge: "text-zinc-400",   tag: "text-zinc-300 bg-zinc-700/60 border-zinc-600/40",    border: "border-l-zinc-600/60"   },
};

export default function Experience() {
  const { ref, visible } = useReveal();

  return (
    <section id="experience" className="py-20 border-t border-zinc-900">
      <div className="max-w-6xl mx-auto px-8">
        <div ref={ref} className={`sr ${visible ? "in" : ""}`}>

          <div className="section-title">
            <span className="font-mono text-cyan-400 text-sm shrink-0">02.</span>
            <h2 className="text-2xl font-bold text-white shrink-0">Experience</h2>
          </div>

          <div className="flex flex-col gap-5">
            {jobs.map((job, i) => {
              const a = accent[job.accent];
              return (
                <div
                  key={i}
                  className={`rounded-xl border border-zinc-800 border-l-2 ${a.border} bg-zinc-900/40 p-6`}
                >
                  {/* Header */}
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 mb-4">
                    <div>
                      <h3 className="text-white font-semibold text-base">{job.role}</h3>
                      <div className="flex items-center gap-1.5 mt-0.5">
                        <span className={`text-sm font-medium ${a.badge}`}>{job.company}</span>
                        {job.url && (
                          <a href={job.url} target="_blank" rel="noopener noreferrer"
                            className="text-zinc-600 hover:text-zinc-400 transition-colors">
                            <ExternalLink size={11} />
                          </a>
                        )}
                      </div>
                    </div>
                    <div className="text-xs font-mono text-zinc-500 sm:text-right shrink-0">
                      <div>{job.period}</div>
                      <div className="mt-0.5">{job.location}</div>
                    </div>
                  </div>

                  {/* Bullets */}
                  <ul className="space-y-2 mb-4">
                    {job.bullets.map((b, j) => (
                      <li key={j} className="flex items-start gap-2 text-sm text-zinc-400 leading-relaxed">
                        <span className={`mt-1.5 w-1.5 h-1.5 rounded-full shrink-0 ${a.dot}`} />
                        {b}
                      </li>
                    ))}
                  </ul>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {job.tags.map(tag => (
                      <span key={tag} className={`text-xs px-2 py-0.5 rounded border ${a.tag}`}>{tag}</span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
