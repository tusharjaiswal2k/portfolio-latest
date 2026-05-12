"use client";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { label: "About",      href: "#about"      },
  { label: "Experience", href: "#experience" },
  { label: "Projects",   href: "#projects"   },
  { label: "Skills",     href: "#skills"     },
  { label: "Education",  href: "#education"  },
  { label: "Contact",    href: "#contact"    },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen]         = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
      scrolled ? "bg-[#0a0a0a]/90 backdrop-blur border-b border-white/5" : ""
    }`}>
      <div className="max-w-6xl mx-auto px-8 h-16 flex items-center justify-between">

        {/* Logo */}
        <a href="#" className="font-mono text-cyan-400 font-semibold text-base tracking-tight">
          <span className="text-zinc-600">{"<"}</span>TJ<span className="text-zinc-600">{"/>"}</span>
        </a>

        {/* Desktop links */}
        <nav className="hidden md:flex items-center gap-7">
          {links.map(l => (
            <a
              key={l.label}
              href={l.href}
              className="text-sm text-zinc-400 hover:text-white transition-colors"
            >
              {l.label}
            </a>
          ))}
          <a
            href="/TusharJaiswal_Resume.pdf"
            download
            className="text-sm font-medium px-4 py-1.5 rounded border border-cyan-500/40 text-cyan-400 hover:bg-cyan-500/10 transition-colors"
          >
            Resume
          </a>
        </nav>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-zinc-400 hover:text-white transition-colors"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="md:hidden bg-[#0d0d0d] border-b border-white/5">
          <nav className="max-w-6xl mx-auto px-8 py-5 flex flex-col gap-4">
            {links.map(l => (
              <a
                key={l.label}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-sm text-zinc-300 hover:text-cyan-400 transition-colors"
              >
                {l.label}
              </a>
            ))}
            <a
              href="/TusharJaiswal_Resume.pdf"
              download
              className="self-start text-sm font-medium px-4 py-1.5 rounded border border-cyan-500/40 text-cyan-400 hover:bg-cyan-500/10 transition-colors"
            >
              Resume
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
