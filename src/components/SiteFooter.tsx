import { Link } from "@tanstack/react-router";

export function SiteFooter() {
  return (
    <footer className="bg-[color:var(--ink)] text-[color:var(--bone)]/70 mt-32">
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          <div className="md:col-span-6">
            <p className="font-serif text-3xl md:text-4xl text-[color:var(--bone)] leading-tight max-w-[20ch]">
              Let's build something <span className="italic">enduring</span>.
            </p>
            <p className="text-sm mt-6 max-w-[42ch]">
              Open to internships, research collaborations, and student-led
              construction initiatives focused on sustainability.
            </p>
          </div>
          <div className="md:col-span-3 text-sm">
            <p className="text-[10px] uppercase tracking-[0.22em] text-[color:var(--bone)]/40 mb-4">Reach</p>
            <a href="mailto:skallingalanshu05@gmail.com" className="block hover:text-[color:var(--bone)] transition-colors">skallingalanshu05@gmail.com</a>
            <a href="tel:+917907213871" className="block hover:text-[color:var(--bone)] transition-colors mt-1">+91 79072 13871</a>
            <p className="mt-3">Kallingal House, Karalam<br />Thrissur, Kerala</p>
          </div>
          <div className="md:col-span-3 text-sm">
            <p className="text-[10px] uppercase tracking-[0.22em] text-[color:var(--bone)]/40 mb-4">Index</p>
            <Link to="/about" className="block hover:text-[color:var(--bone)] transition-colors">About</Link>
            <Link to="/work" className="block hover:text-[color:var(--bone)] transition-colors mt-1">Work</Link>
            <Link to="/contact" className="block hover:text-[color:var(--bone)] transition-colors mt-1">Contact</Link>
            <a href="https://www.linkedin.com/in/anshunathy-s-kallingal-" target="_blank" rel="noopener noreferrer" className="block hover:text-[color:var(--bone)] transition-colors mt-1">LinkedIn ↗</a>
          </div>
        </div>
        <div className="mt-20 pt-6 border-t border-[color:var(--bone)]/10 flex flex-col sm:flex-row justify-between gap-3 text-[10px] uppercase tracking-[0.2em] text-[color:var(--bone)]/40">
          <span>© {new Date().getFullYear()} Anshunathy S Kallingal</span>
          <span>Civil Engineering · Est. 2023</span>
        </div>
      </div>
    </footer>
  );
}
