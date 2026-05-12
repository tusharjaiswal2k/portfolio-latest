"use client";
import { useReveal } from "./hooks/useReveal";

const categories = [
  { label: "Backend",           skills: ["Node.js", "NestJS", "Express.js", "TypeScript", "JavaScript", "Python"] },
  { label: "Databases",         skills: ["PostgreSQL", "MongoDB", "MySQL", "ClickHouse", "TimeScaleDB", "Redis"] },
  { label: "Messaging",         skills: ["Apache Kafka", "Bull Queue", "Event-Driven Architecture"] },
  { label: "Cloud & DevOps",    skills: ["AWS", "EC2", "S3", "SES", "CloudFront", "Akamai", "Docker", "GitHub Actions", "BitBucket"] },
  { label: "Architecture",      skills: ["Microservices", "System Design", "Low-Level Design", "REST APIs", "gRPC", "CDN Optimisation"] },
  { label: "Frontend",          skills: ["React.js", "Next.js", "HTML", "CSS", "Redux", "Tailwind CSS"] },
];

export default function Skills() {
  const { ref, visible } = useReveal();

  return (
    <section id="skills" className="py-20 border-t border-zinc-900">
      <div className="max-w-6xl mx-auto px-8">
        <div ref={ref} className={`sr ${visible ? "in" : ""}`}>

          <div className="section-title">
            <span className="font-mono text-cyan-400 text-sm shrink-0">04.</span>
            <h2 className="text-2xl font-bold text-white shrink-0">Skills</h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {categories.map(cat => (
              <div key={cat.label} className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-5">
                <p className="text-xs font-semibold text-zinc-300 uppercase tracking-wider mb-3">{cat.label}</p>
                <div className="flex flex-wrap gap-2">
                  {cat.skills.map(s => (
                    <span
                      key={s}
                      className="text-xs text-zinc-400 bg-zinc-800 border border-zinc-700 rounded px-2 py-1 hover:text-cyan-400 hover:border-cyan-500/40 transition-colors cursor-default"
                    >
                      {s}
                    </span>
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
