import { createFileRoute, Link } from "@tanstack/react-router";
import heroBridge from "@/assets/hero-bridge.jpg";
import bridgeWide from "@/assets/bridge-wide.jpg";
import detailRebar from "@/assets/detail-rebar.jpg";

export const Route = createFileRoute("/")({
  component: IndexPage,
});

function IndexPage() {
  return (
    <div className="w-full bg-[color:var(--bone)] text-[color:var(--ink)] flex flex-col lg:flex-row">
      {/* Sticky visual aside */}
      <aside className="hidden lg:block lg:w-[40%] sticky top-16 self-start h-[calc(100vh-4rem)] overflow-hidden bg-[color:var(--concrete)] border-r border-[color:var(--concrete)]">
        <img
          src={heroBridge}
          alt="Concrete bridge pier study, morning light"
          className="absolute inset-0 size-full object-cover grayscale opacity-70 mix-blend-multiply"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[color:var(--bone)]/40" />
        <div className="absolute top-10 left-10 right-10 flex items-center gap-4">
          <span className="h-px w-8 bg-[color:var(--oxide)]" />
          <span className="font-mono text-[10px] uppercase tracking-[0.4em] text-[color:var(--muted-foreground)]">
            Plate 01 — Bridge pier
          </span>
        </div>
        <div className="absolute bottom-14 left-12 right-12">
          <div className="font-mono text-[10px] uppercase tracking-[0.4em] text-[color:var(--muted-foreground)] mb-6 flex items-center gap-4">
            <span className="h-px w-8 bg-[color:var(--oxide)]" />
            Reference 2024.02
          </div>
          <p className="font-serif text-[color:var(--ink)] text-2xl max-w-[320px] leading-tight">
            Engineering the foundations of{" "}
            <span className="italic text-[color:var(--oxide)]">sustainable</span> urban growth.
          </p>
        </div>
      </aside>

      {/* Content side */}
      <main className="w-full lg:w-[60%] px-6 md:px-16 lg:px-24 py-20 flex flex-col gap-32">
        {/* Hero */}
        <section className="flex flex-col gap-10">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-[color:var(--oxide)] animate-pulse" />
            <span className="font-mono text-[10px] uppercase tracking-widest text-[color:var(--oxide)] font-semibold">
              Available · Internship cycle 2026
            </span>
          </div>

          <div className="max-w-3xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-[color:var(--muted-foreground)] mb-6">
              Anshunathy S Kallingal
            </p>
            <h1 className="font-serif text-5xl md:text-7xl lg:text-[5.25rem] leading-[1.05] text-[color:var(--ink)] mb-10 text-balance">
              Structural integrity
              <br />
              meets architectural{" "}
              <span className="text-[color:var(--oxide)] italic">finesse.</span>
            </h1>
            <p className="text-xl text-[color:var(--muted-foreground)] leading-relaxed font-light max-w-xl">
              Third-year B.Tech student at Christ College of Engineering. Specializing in the
              intersection of{" "}
              <span className="text-[color:var(--ink)] font-medium">load-bearing precision</span>{" "}
              and circular resource management.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              to="/work"
              className="inline-flex items-center gap-2 py-3 pl-5 pr-4 bg-[color:var(--ink)] text-[color:var(--bone)] text-xs font-mono uppercase tracking-widest hover:bg-[color:var(--oxide)] transition-colors"
            >
              Selected work
              <span aria-hidden>→</span>
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center py-3 px-5 text-xs font-mono uppercase tracking-widest border border-[color:var(--concrete)] hover:border-[color:var(--ink)] transition-colors"
            >
              Get in touch
            </Link>
          </div>
        </section>

        {/* Metrics */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[color:var(--concrete)] border-y border-[color:var(--concrete)]">
          <div className="bg-[color:var(--bone)] py-10 pr-8">
            <p className="font-mono text-[10px] uppercase tracking-widest text-[color:var(--muted-foreground)] mb-4">
              Academic CGPA
            </p>
            <p className="text-5xl font-serif text-[color:var(--ink)]">
              9.12 <span className="text-sm font-mono text-[color:var(--muted-foreground)]">/10</span>
            </p>
          </div>
          <div className="bg-[color:var(--bone)] py-10 px-8">
            <p className="font-mono text-[10px] uppercase tracking-widest text-[color:var(--muted-foreground)] mb-4">
              Current Base
            </p>
            <p className="text-3xl font-medium text-[color:var(--ink)]">Thrissur, KL</p>
            <div className="h-0.5 w-6 bg-[color:var(--oxide)] mt-4" />
          </div>
          <div className="bg-[color:var(--bone)] py-10 pl-8">
            <p className="font-mono text-[10px] uppercase tracking-widest text-[color:var(--muted-foreground)] mb-4">
              Core Discipline
            </p>
            <p className="text-lg leading-snug text-[color:var(--ink)] font-medium italic font-serif">
              Civil Engineering &amp; Sustainable Design
            </p>
          </div>
        </section>

        {/* Disciplines */}
        <section>
          <div className="flex items-center gap-4 mb-16">
            <h2 className="font-mono text-[10px] uppercase tracking-[0.4em] text-[color:var(--muted-foreground)]">
              Areas of Practice
            </h2>
            <div className="flex-1 h-px bg-[color:var(--concrete)]" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { k: "01", h: "Structural Design", b: "Analysis of reinforced concrete and steel framing using STAAD Pro standards." },
              { k: "02", h: "Sustainable Const.", b: "Circular building cycles focused on repurposing demolition waste as high-value resources." },
              { k: "03", h: "Site Practice", b: "Technical analysis of PWD bridge infrastructure and field survey methodologies." },
            ].map((d) => (
              <div key={d.k} className="flex flex-col gap-4">
                <span className="font-mono text-[10px] text-[color:var(--oxide)]">{d.k} //</span>
                <h3 className="text-2xl font-serif text-[color:var(--ink)]">{d.h}</h3>
                <p className="text-sm text-[color:var(--muted-foreground)] leading-relaxed">{d.b}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Selected projects */}
        <section className="flex flex-col gap-24">
          <div className="flex justify-between items-end">
            <h2 className="font-mono text-[10px] uppercase tracking-[0.4em] text-[color:var(--muted-foreground)]">
              Selected Works
            </h2>
            <Link to="/work" className="text-xs font-semibold text-[color:var(--ink)] border-b border-[color:var(--ink)] pb-1 hover:text-[color:var(--oxide)] hover:border-[color:var(--oxide)] transition-colors">
              Explore Case Studies
            </Link>
          </div>

          {/* Project 1 */}
          <article className="group grid md:grid-cols-12 gap-8 items-start">
            <div className="md:col-span-7 overflow-hidden">
              <div className="aspect-[16/10] bg-[color:var(--concrete)] relative">
                <img
                  src={bridgeWide}
                  alt="Highway bridge over a river"
                  loading="lazy"
                  className="absolute inset-0 size-full object-cover grayscale opacity-90 group-hover:scale-[1.02] group-hover:opacity-100 transition-all duration-700 ease-out"
                />
                <span className="absolute top-6 left-6 bg-white/95 px-3 py-1 text-[9px] font-mono uppercase tracking-widest font-bold shadow-sm">
                  Field Internship
                </span>
              </div>
            </div>
            <div className="md:col-span-5 flex flex-col pt-4">
              <span className="font-mono text-[10px] text-[color:var(--muted-foreground)] mb-4">JUN 2025</span>
              <h3 className="text-3xl font-serif mb-4 text-[color:var(--ink)]">PWD Bridges Section</h3>
              <p className="text-[color:var(--muted-foreground)] text-sm leading-relaxed mb-8">
                Technical analysis and structural survey focusing on Chirakkal, Puthur &amp;
                Kolangatukara bridge segments.
              </p>
              <Link
                to="/work"
                className="self-start px-6 py-3 border border-[color:var(--concrete)] text-xs font-mono uppercase tracking-widest hover:bg-[color:var(--ink)] hover:text-[color:var(--bone)] hover:border-[color:var(--ink)] transition-all"
              >
                View Details
              </Link>
            </div>
          </article>

          {/* Project 2 */}
          <article className="group grid md:grid-cols-12 gap-8 items-start">
            <div className="md:col-span-5 flex flex-col pt-4 md:order-1">
              <span className="font-mono text-[10px] text-[color:var(--muted-foreground)] mb-4">JUN 2025</span>
              <h3 className="text-3xl font-serif mb-4 text-[color:var(--ink)]">Rethinking Demolition</h3>
              <p className="text-[color:var(--muted-foreground)] text-sm leading-relaxed mb-8">
                Innovative proposal for resource recovery selected for the City Finale of the
                Bharat Nav-Nirman challenge.
              </p>
              <Link
                to="/work"
                className="self-start px-6 py-3 border border-[color:var(--concrete)] text-xs font-mono uppercase tracking-widest hover:bg-[color:var(--ink)] hover:text-[color:var(--bone)] hover:border-[color:var(--ink)] transition-all"
              >
                View Concept
              </Link>
            </div>
            <div className="md:col-span-7 overflow-hidden md:order-2">
              <div className="aspect-[16/10] bg-[color:var(--concrete)] relative">
                <img
                  src={detailRebar}
                  alt="Rebar and structural detail"
                  loading="lazy"
                  className="absolute inset-0 size-full object-cover grayscale opacity-90 group-hover:scale-[1.02] group-hover:opacity-100 transition-all duration-700 ease-out"
                />
                <span className="absolute top-6 right-6 bg-white/95 px-3 py-1 text-[9px] font-mono uppercase tracking-widest font-bold shadow-sm">
                  Award Winning
                </span>
              </div>
            </div>
          </article>
        </section>

        {/* Quote */}
        <section className="py-20 border-t border-[color:var(--concrete)]">
          <p className="text-4xl md:text-5xl font-serif leading-tight italic text-[color:var(--concrete)]">
            The slow craft of
            <br />
            <span className="text-[color:var(--ink)] not-italic">building things that last.</span>
          </p>
        </section>
      </main>
    </div>
  );
}
