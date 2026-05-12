"use client";
import { useReveal } from "./hooks/useReveal";

const stats = [
  { n: "~4 yrs", label: "Experience" },
  { n: "200+", label: "Merchants Served" },
  { n: "~40%", label: "DB Cost Reduction" },
  { n: "~95%", label: "Billing Accuracy" },
];

export default function About() {
  const { ref, visible } = useReveal();

  return (
    <section id="about" className="py-20 border-t border-zinc-900">
      <div className="max-w-6xl mx-auto px-8">
        <div ref={ref} className={`sr ${visible ? "in" : ""}`}>

          <div className="section-title">
            <span className="font-mono text-cyan-400 text-sm shrink-0">01.</span>
            <h2 className="text-2xl font-bold text-white shrink-0">About</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-10">

            {/* Text */}
            <div className="space-y-4 text-zinc-400 leading-relaxed text-sm sm:text-base">
              <p>
                I&apos;m a <strong className="text-white font-medium">Backend-Focused Software Engineer</strong> with
                4 years of professional experience, passionate about building scalable systems,
                high-performance APIs, and reliable backend architectures.
              </p>
              <p>
                At <span className="text-cyan-400 font-medium">Primathon (Gokwik)</span>, I work on{" "}
                <span className="text-white font-medium">KwikEngage</span> — a multi-channel engagement
                platform serving 200+ merchants via WhatsApp, Instagram, Email, and more.
                I led the <span className="text-white font-medium">PostgreSQL → ClickHouse migration</span> cutting
                analytics costs by ~40%, and optimised CDN delivery (CloudFront → Akamai) for
                high-throughput workloads.
              </p>
              <p>
                Previously at <span className="text-white font-medium">TSAW Drones</span>, I built drone
                precision-agriculture platforms — designing microservices for mission planning,
                collision avoidance, and real-time telemetry across 100+ missions.
              </p>
              <p>
                I continuously invest in <span className="text-white font-medium">DSA, System Design,
                  and Low-Level Design</span> because great engineering starts with strong fundamentals.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-3">
              {stats.map(s => (
                <div key={s.label} className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-5 text-center">
                  <div className="text-2xl font-extrabold grad mb-1">{s.n}</div>
                  <div className="text-xs text-zinc-500">{s.label}</div>
                </div>
              ))}
              <div className="col-span-2 rounded-xl border border-zinc-800 bg-zinc-900/60 p-4">
                <p className="text-xs font-mono text-cyan-400 mb-2 uppercase tracking-wider">Currently Exploring</p>
                <div className="flex flex-wrap gap-2">
                  {["Apache Kafka", "ClickHouse", "MCP Tools", "AI Automation", "gRPC"].map(t => (
                    <span key={t} className="text-xs text-zinc-400 bg-zinc-800 border border-zinc-700 rounded px-2 py-0.5">{t}</span>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
