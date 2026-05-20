import { createFileRoute } from "@tanstack/react-router";
import bridgeWide from "@/assets/bridge-wide.jpg";
import detailRebar from "@/assets/detail-rebar.jpg";

export const Route = createFileRoute("/work")({
  head: () => ({
    meta: [
      { title: "Work — Anshunathy S Kallingal" },
      { name: "description", content: "Field internship at PWD Bridges Section Thrissur, the AquaNova water-management concept and the Rethinking Demolition C&D waste proposal." },
      { property: "og:title", content: "Selected Work — Anshunathy S Kallingal" },
      { property: "og:description", content: "Field studies and research in structural engineering and sustainable construction." },
    ],
  }),
  component: WorkPage,
});

function WorkPage() {
  return (
    <>
      <section className="blueprint-grid">
        <div className="max-w-7xl mx-auto px-6 pt-16 pb-16">
          <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-[color:var(--oxide)]">
            02 — Work & recognition
          </span>
          <h1 className="mt-6 font-serif text-5xl sm:text-7xl leading-[0.95] tracking-tight max-w-[22ch] text-balance">
            Field studies, research concepts and a growing body of <span className="italic">civic</span> practice.
          </h1>
        </div>
      </section>

      {/* INTERNSHIP CASE STUDY */}
      <section className="max-w-7xl mx-auto px-6 py-20 border-t border-border">
        <div className="grid grid-cols-12 gap-8 mb-12">
          <div className="col-span-12 md:col-span-4">
            <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground mb-3">
              Case 001 · Internship · Jun 2025
            </div>
            <h2 className="font-serif text-4xl leading-tight">PWD Bridges Section, Thrissur</h2>
          </div>
          <div className="col-span-12 md:col-span-8 md:pl-12">
            <p className="text-lg leading-relaxed text-pretty max-w-[60ch]">
              A field internship with the Public Works Department's bridges division. I
              visited major active projects — <strong>Chirakkal</strong>,
              <strong> Puthur</strong> and <strong>Kolangatukara</strong> — moving through
              construction sequences, structural components and the on-site decisions
              that don't appear in any drawing.
            </p>
            <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              {[
                "Substructure & deck systems observed in situ",
                "Reinforcement detailing and form-work practice",
                "Connecting theory to site logistics & sequencing",
                "Coordination across engineering & contracting teams",
              ].map((t) => (
                <li key={t} className="flex gap-3 border-l-2 border-[color:var(--oxide)] pl-3 py-1">
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-6">
          <img src={bridgeWide} alt="Bridge over river" loading="lazy" width={1600} height={1000}
            className="col-span-12 md:col-span-8 w-full aspect-[16/10] object-cover rounded-md" />
          <img src={detailRebar} alt="Structural rebar detail" loading="lazy" width={1200} height={1500}
            className="col-span-12 md:col-span-4 w-full aspect-[3/4] md:aspect-auto md:h-full object-cover rounded-md" />
        </div>
      </section>

      {/* ACHIEVEMENTS / PROJECTS */}
      <section className="bg-secondary/40 border-y border-border">
        <div className="max-w-7xl mx-auto px-6 py-24">
          <div className="flex items-end justify-between mb-16 border-b border-border pb-6">
            <h2 className="font-serif text-4xl sm:text-5xl">Recognition</h2>
            <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">[ 003 ]</span>
          </div>

          <div className="space-y-16">
            {[
              {
                tag: "Finalist · City round",
                title: "Rethinking Demolition: From Waste Generation to Resource Recovery",
                body: "Selected for the City Finale of the Bharat Nav-Nirman challenge — a national initiative by NICMAR University and The Times of India. The proposal reframes C&D waste as a resource stream and outlines tactical interventions for sustainable construction at the municipal scale.",
                org: "NICMAR University × The Times of India",
              },
              {
                tag: "First prize · Pitchfest",
                title: "An innovative response to the global water crisis",
                body: "Awarded first prize at Pitchfest during the Civil fest at Christ College of Engineering, Irinjalakuda, for a solution addressing scarcity, reuse and equitable distribution of water in the built environment.",
                org: "Civil fest · Christ College of Engineering",
              },
              {
                tag: "Featured presentation",
                title: "AquaNova — water management concept",
                body: "Presented the AquaNova concept at the RDS Conclave organised by RDS BIM Design Services at Infopark Koratty. The talk explored an integrated approach to water as infrastructure within a BIM-driven design workflow.",
                org: "RDS BIM Design Services · Infopark Koratty",
              },
            ].map((a, i) => (
              <article key={a.title} className="grid grid-cols-12 gap-8 group">
                <div className="col-span-12 md:col-span-3">
                  <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-[color:var(--oxide)] mb-2">
                    0{i + 1}
                  </div>
                  <div className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
                    {a.tag}
                  </div>
                </div>
                <div className="col-span-12 md:col-span-9 md:pl-8 border-l border-border">
                  <h3 className="font-serif text-3xl leading-tight">{a.title}</h3>
                  <p className="mt-4 text-base leading-relaxed text-pretty max-w-[62ch] text-muted-foreground">
                    {a.body}
                  </p>
                  <p className="mt-4 text-[11px] font-mono uppercase tracking-widest">{a.org}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
