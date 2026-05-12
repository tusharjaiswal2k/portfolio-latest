"use client";
import { useReveal } from "./hooks/useReveal";
import { Mail, Github, Linkedin, Phone, Copy, Check } from "lucide-react";
import { useState } from "react";

export default function Contact() {
  const { ref, visible } = useReveal();
  const [copied, setCopied] = useState(false);

  const copy = () => {
    navigator.clipboard.writeText("tusharjaiswal2k@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="py-20 border-t border-zinc-900">
      <div className="max-w-6xl mx-auto px-8">
        <div ref={ref} className={`sr ${visible ? "in" : ""}`}>

          <div className="section-title">
            <span className="font-mono text-cyan-400 text-sm shrink-0">06.</span>
            <h2 className="text-2xl font-bold text-white shrink-0">Contact</h2>
          </div>

          <div className="max-w-xl">
            <p className="text-zinc-400 text-base leading-relaxed mb-8">
              I&apos;m open to <span className="text-white font-medium">backend engineering roles</span> in
              strong product companies and high-growth startups. If you have an opportunity or just want
              to connect — reach out any time.
            </p>

            {/* Action buttons — same responsive pattern as Hero */}
            <div className="flex flex-col items-stretch sm:flex-row sm:items-center gap-3 mb-8">
              <a
                href="mailto:tusharjaiswal2k@gmail.com"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-cyan-400 text-black font-semibold text-sm hover:bg-cyan-300 transition-colors"
              >
                <Mail size={15} /> Say Hello
              </a>
              <button
                onClick={copy}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg border border-zinc-700 text-zinc-400 text-sm font-mono hover:border-zinc-500 hover:text-white transition-colors"
              >
                {copied
                  ? <><Check size={14} className="text-cyan-400" /><span className="text-cyan-400">Copied!</span></>
                  : <><Copy size={14} className="shrink-0" /><span className="truncate">tusharjaiswal2k@gmail.com</span></>
                }
              </button>
            </div>

            {/* Social icons */}
            <div className="flex items-center gap-3">
              {[
                { label: "LinkedIn", href: "https://www.linkedin.com/in/tushar-jaiswal-a231871b6/", icon: <Linkedin size={18} /> },
                { label: "GitHub",   href: "https://github.com/tusharjaiswal2k",                    icon: <Github   size={18} /> },
                { label: "Phone",    href: "tel:+919315758208",                                      icon: <Phone    size={18} /> },
              ].map(s => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.label !== "Phone" ? "_blank" : undefined}
                  rel={s.label !== "Phone" ? "noopener noreferrer" : undefined}
                  aria-label={s.label}
                  className="flex items-center justify-center w-10 h-10 rounded-lg border border-zinc-800 text-zinc-500 hover:text-cyan-400 hover:border-cyan-500/40 transition-colors"
                >
                  {s.icon}
                </a>
              ))}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
