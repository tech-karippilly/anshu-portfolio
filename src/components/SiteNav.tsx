import { Link } from "@tanstack/react-router";

const links = [
  { to: "/", label: "Index" },
  { to: "/about", label: "About" },
  { to: "/work", label: "Work" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteNav() {
  return (
    <nav className="fixed top-0 inset-x-0 z-50 bg-[color:var(--bone)]/85 backdrop-blur-md border-b border-[color:var(--concrete)]">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 h-16 flex items-center justify-between">
        <Link to="/" className="font-serif text-2xl tracking-tight leading-none text-[color:var(--ink)]">
          Anshunathy <span className="text-[color:var(--muted-foreground)] font-sans font-normal tracking-widest uppercase text-[10px] ml-1">SK</span>
        </Link>
        <div className="flex gap-6 sm:gap-10 font-mono text-[10px] uppercase tracking-[0.3em] text-[color:var(--muted-foreground)]">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="hover:text-[color:var(--oxide)] transition-colors"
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
