import { Link } from "@tanstack/react-router";

export function SiteFooter() {
  return (
    <footer className="bg-[color:var(--bone)] border-t border-[color:var(--concrete)] text-[color:var(--ink)]">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 pt-20 pb-10 grid grid-cols-1 md:grid-cols-2 gap-20">
        <div>
          <h4 className="font-serif text-3xl mb-6 leading-tight">Let's build something enduring.</h4>
          <p className="text-[color:var(--muted-foreground)] text-sm max-w-sm mb-10 leading-relaxed">
            Open to internships, research collaborations, and student-led construction
            initiatives focused on urban sustainability.
          </p>
          <div className="flex flex-col gap-3 font-mono text-sm text-[color:var(--ink)]">
            <a href="mailto:skallingalanshu05@gmail.com" className="hover:text-[color:var(--oxide)] transition-colors">skallingalanshu05@gmail.com</a>
            <a href="tel:+917907213871" className="hover:text-[color:var(--oxide)] transition-colors">+91 79072 13871</a>
            <p className="text-[color:var(--muted-foreground)] text-xs">Kallingal House, Karalam — Thrissur</p>
          </div>
        </div>
        <div className="flex flex-col justify-between">
          <div className="grid grid-cols-2 gap-8 font-mono text-[10px] uppercase tracking-[0.2em] text-[color:var(--muted-foreground)]">
            <div className="flex flex-col gap-4">
              <Link to="/about" className="hover:text-[color:var(--ink)]">About Me</Link>
              <Link to="/work" className="hover:text-[color:var(--ink)]">Selected Work</Link>
              <Link to="/contact" className="hover:text-[color:var(--ink)]">Contact</Link>
            </div>
            <div className="flex flex-col gap-4">
              <a href="https://www.linkedin.com/in/anshunathy-s-kallingal-" target="_blank" rel="noopener noreferrer" className="hover:text-[color:var(--ink)]">LinkedIn ↗</a>
            </div>
          </div>
          <div className="mt-16 pt-6 border-t border-[color:var(--concrete)]">
            <p className="font-mono text-[9px] uppercase tracking-[0.35em] text-[color:var(--muted-foreground)]">
              Civil Engineering · Est. 2023 · © {new Date().getFullYear()} Anshunathy S Kallingal
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
