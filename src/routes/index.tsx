import { createFileRoute, Link } from "@tanstack/react-router";
import heroBridge from "@/assets/hero-bridge.jpg";
import bridgeWide from "@/assets/bridge-wide.jpg";

export const Route = createFileRoute("/")({
  component: IndexPage,
});

function IndexPage() {
  return (
    <>
      {/* HERO */}
      <section className="blueprint-grid">
        <div className="max-w-7xl mx-auto px-6 pt-20 pb-24">
          <div className="flex items-center gap-3 mb-10">
            <span className="size-2 rounded-full bg-[color:var(--oxide)] animate-pulse" />
            <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
              Available · Internship cycle 2026
            </span>
          </div>

          <h1 className="font-serif text-5xl sm:text-7xl lg:text-[8.5rem] leading-[0.92] tracking-tight text-balance max-w-[16ch]">
            Structural integrity
            <br />
            meets architectural{" "}
            <span className="italic text-[color:var(--oxide)]">finesse</span>.
          </h1>

          <div className="mt-16 grid grid-cols-12 gap-6">
            <div className="col-span-12 lg:col-span-7">
              <div className="relative w-full aspect-[4/5] sm:aspect-[5/4] lg:aspect-[4/5] overflow-hidden rounded-md outline outline-1 -outline-offset-1 outline-black/5 bg-[color:var(--concrete)]">
                <img
                  src={heroBridge}
                  alt="Concrete bridge pier under construction"
                  width={1280}
                  height={1600}
                  className="absolute inset-0 size-full object-cover"
                />
                <span className="absolute bottom-4 left-4 font-mono text-[10px] uppercase tracking-[0.2em] text-[color:var(--bone)]/80 mix-blend-difference">
                  Plate 01 — Bridge pier study
                </span>
              </div>
            </div>

            <div className="col-span-12 lg:col-span-5 flex flex-col justify-end pb-4">
              <p className="text-lg leading-relaxed text-pretty max-w-[40ch] mb-10">
                I'm <strong className="font-semibold">Anshunathy</strong>, a third-year
                B.Tech Civil Engineering student at Christ College of Engineering, Irinjalakuda.
                I work at the intersection of structure, sustainability and the slow
                craft of building things that last.
              </p>
              <dl className="grid grid-cols-2 gap-x-8 gap-y-6 mb-10 text-sm">
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-1">CGPA</dt>
                  <dd className="font-serif text-3xl">9.12<span className="text-muted-foreground text-lg">/10</span></dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-1">Based in</dt>
                  <dd className="font-serif text-3xl">Thrissur</dd>
                </div>
              </dl>
              <div className="flex flex-wrap gap-3">
                <Link
                  to="/work"
                  className="inline-flex items-center gap-2 py-2.5 pl-4 pr-3 bg-[color:var(--ink)] text-[color:var(--bone)] rounded-sm text-sm font-medium transition-transform active:scale-[0.98] hover:bg-[color:var(--ink)]/90"
                >
                  View selected work
                  <svg className="size-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                  </svg>
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center py-2.5 px-4 rounded-sm text-sm font-medium ring-1 ring-border hover:bg-secondary transition-colors"
                >
                  Get in touch
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PRACTICE STRIP */}
      <section className="border-y border-border bg-secondary/40">
        <div className="max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 md:grid-cols-3 gap-12">
          {[
            { k: "01", h: "Structural Design", b: "Reinforced concrete, steel framing and analysis with STAAD Pro." },
            { k: "02", h: "Sustainable Construction", b: "Reframing demolition waste as a resource for circular building." },
            { k: "03", h: "Site Practice", b: "Field study at PWD bridge projects across Thrissur district." },
          ].map((c) => (
            <div key={c.k} className="border-l border-border pl-6">
              <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-[color:var(--oxide)] mb-4">
                {c.k} / Discipline
              </div>
              <h3 className="font-serif text-3xl mb-3">{c.h}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed max-w-[36ch]">{c.b}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURED WORK PREVIEW */}
      <section className="max-w-7xl mx-auto px-6 py-28">
        <div className="flex items-end justify-between mb-12 pb-6 border-b border-border">
          <h2 className="font-serif text-4xl sm:text-5xl">Selected field work</h2>
          <Link to="/work" className="font-mono text-[10px] uppercase tracking-[0.25em] hover:text-[color:var(--oxide)] transition-colors">
            All work →
          </Link>
        </div>

        <div className="grid grid-cols-12 gap-8">
          <article className="col-span-12 md:col-span-8 group">
            <div className="overflow-hidden rounded-md">
              <img
                src={bridgeWide}
                alt="Concrete highway bridge over a river"
                loading="lazy"
                width={1600}
                height={1000}
                className="w-full aspect-[16/10] object-cover transition-transform duration-700 group-hover:scale-[1.02]"
              />
            </div>
            <div className="mt-6 flex justify-between items-start">
              <div>
                <h3 className="font-serif text-2xl">PWD Bridges Section — Thrissur</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  Field internship · Chirakkal, Puthur & Kolangatukara bridges
                </p>
              </div>
              <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Jun 2025</span>
            </div>
          </article>

          <article className="col-span-12 md:col-span-4 group flex flex-col">
            <div className="rounded-md bg-[color:var(--ink)] text-[color:var(--bone)] p-8 flex-1 flex flex-col justify-between min-h-[24rem]">
              <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-[color:var(--oxide)]">Research · Concept</span>
              <div>
                <h3 className="font-serif text-3xl leading-tight italic">
                  Rethinking Demolition
                </h3>
                <p className="text-sm text-[color:var(--bone)]/70 mt-4 leading-relaxed">
                  From waste generation to resource recovery — selected for the
                  City Finale of the Bharat Nav-Nirman challenge.
                </p>
              </div>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
