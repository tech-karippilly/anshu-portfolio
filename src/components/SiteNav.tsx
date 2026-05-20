import { Link } from "@tanstack/react-router";

const links = [
  { to: "/", label: "Index" },
  { to: "/about", label: "About" },
  { to: "/work", label: "Work" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteNav() {
  return (
    <nav className="fixed top-0 inset-x-0 z-50 bg-[color:var(--ink)]/85 backdrop-blur-md border-b border-[color:var(--oxide)]/20">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="font-serif text-2xl tracking-tight leading-none text-[color:var(--bone)]">
          Anshunathy <span className="italic font-light text-[color:var(--bone)]/50">SK</span>
        </Link>
        <div className="flex gap-6 sm:gap-10 text-[10px] font-bold uppercase tracking-[0.22em] text-[color:var(--bone)]/60">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="hover:text-[color:var(--bone)] transition-colors"
              activeOptions={{ exact: true }}
              activeProps={{ className: "text-[color:var(--oxide)]" }}
            >
              {l.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
