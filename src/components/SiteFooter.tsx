import { Link } from "@tanstack/react-router";

export function SiteFooter() {
  return (
    <footer className="bg-[color:var(--ink)] text-[color:var(--bone)]/70 border-t border-[color:var(--oxide)]/20 mt-24">
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-end">
          <div>
            <h2 className="font-serif italic text-3xl md:text-4xl text-[color:var(--bone)] leading-tight max-w-[20ch]">
              Let's build something enduring.
            </h2>
            <p className="text-[11px] mt-5 max-w-[42ch] text-[color:var(--bone)]/50 leading-relaxed">
              Open to internships, research collaborations, and student-led
              construction initiatives focused on sustainability.
            </p>
          </div>
          <div className="md:justify-self-center">
            <p className="text-[10px] uppercase tracking-[0.22em] text-[color:var(--bone)]/40 mb-4 font-bold">Reach</p>
            <ul className="space-y-2 text-[11px] uppercase tracking-widest text-[color:var(--bone)]/70">
              <li><a href="mailto:skallingalanshu05@gmail.com" className="hover:text-[color:var(--oxide)] transition-colors">skallingalanshu05@gmail.com</a></li>
              <li><a href="tel:+917907213871" className="hover:text-[color:var(--oxide)] transition-colors">+91 79072 13871</a></li>
              <li className="normal-case tracking-normal text-[color:var(--bone)]/50">Kallingal House, Karalam · Thrissur</li>
            </ul>
          </div>
          <div className="flex justify-between md:justify-end gap-10 text-[10px] font-bold text-[color:var(--oxide)] tracking-widest uppercase">
            {[
              { i: "01", l: "About", to: "/about" as const },
              { i: "02", l: "Work", to: "/work" as const },
              { i: "03", l: "Contact", to: "/contact" as const },
            ].map((x) => (
              <div key={x.i} className="flex flex-col gap-1">
                <span className="text-[color:var(--bone)]/30 text-[8px]">{x.i}</span>
                <Link to={x.to} className="hover:text-[color:var(--bone)]">{x.l}</Link>
              </div>
            ))}
            <div className="flex flex-col gap-1">
              <span className="text-[color:var(--bone)]/30 text-[8px]">04</span>
              <a href="https://www.linkedin.com/in/anshunathy-s-kallingal-" target="_blank" rel="noopener noreferrer" className="hover:text-[color:var(--bone)]">LinkedIn ↗</a>
            </div>
          </div>
        </div>
        <div className="mt-16 pt-6 border-t border-[color:var(--oxide)]/20 flex flex-col sm:flex-row justify-between gap-3 text-[9px] uppercase tracking-[0.3em] text-[color:var(--oxide)]/60">
          <span>Civil Engineering · Est. 2023</span>
          <span>© {new Date().getFullYear()} Anshunathy S Kallingal</span>
        </div>
      </div>
    </footer>
  );
}
