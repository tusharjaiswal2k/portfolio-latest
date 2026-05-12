"use client";
import { useReveal } from "./hooks/useReveal";
import { GraduationCap } from "lucide-react";

const edu = [
  {
    degree:  "Bachelor of Computer Science",
    school:  "Aravali College of Engineering and Management",
    loc:     "Faridabad, Haryana",
    year:    "2022",
    score:   "8.4 CGPA",
  },
  {
    degree:  "Non-Medical (12th Grade)",
    school:  "D.A.V Public School",
    loc:     "Faridabad, Haryana",
    year:    "2018",
    score:   "82%",
  },
];

export default function Education() {
  const { ref, visible } = useReveal();

  return (
    <section id="education" className="py-20 border-t border-zinc-900">
      <div className="max-w-6xl mx-auto px-8">
        <div ref={ref} className={`sr ${visible ? "in" : ""}`}>

          <div className="section-title">
            <span className="font-mono text-cyan-400 text-sm shrink-0">05.</span>
            <h2 className="text-2xl font-bold text-white shrink-0">Education</h2>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {edu.map(e => (
              <div key={e.school} className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-6">
                <div className="flex items-start gap-3 mb-4">
                  <div className="p-2 rounded-lg bg-cyan-400/10 border border-cyan-400/20 shrink-0">
                    <GraduationCap size={18} className="text-cyan-400" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold text-sm leading-snug">{e.degree}</h3>
                    <p className="text-cyan-400 text-xs mt-0.5">{e.school}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-zinc-500 font-mono">{e.loc}</span>
                  <div className="flex items-center gap-3">
                    <span className="text-zinc-500 font-mono">{e.year}</span>
                    <span className="font-semibold text-cyan-400 bg-cyan-400/10 border border-cyan-400/20 rounded px-2 py-0.5">{e.score}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
