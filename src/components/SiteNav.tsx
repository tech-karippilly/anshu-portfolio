import { Link } from "@tanstack/react-router";

const links = [
  { to: "/", label: "Index" },
  { to: "/about", label: "About" },
  { to: "/work", label: "Work" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteNav() {
  return (
    <nav className="fixed top-0 inset-x-0 z-50 bg-background/75 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="font-serif text-2xl tracking-tight leading-none">
          Anshunathy <span className="italic text-[color:var(--oxide)]">SK</span>
        </Link>
        <div className="flex gap-6 sm:gap-10 text-[11px] font-medium uppercase tracking-[0.18em]">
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
