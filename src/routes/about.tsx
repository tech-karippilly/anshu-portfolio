import { createFileRoute } from "@tanstack/react-router";
import portrait from "@/assets/portrait.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Anshunathy S Kallingal" },
      { name: "description", content: "About Anshunathy S Kallingal — civil engineering student, sustainability advocate, and field-driven learner based in Thrissur, Kerala." },
      { property: "og:title", content: "About — Anshunathy S Kallingal" },
      { property: "og:description", content: "Civil engineering student focused on structural design and sustainable construction." },
    ],
  }),
  component: AboutPage,
});

const skills = [
  { name: "AutoCAD", level: "Drafting & detailing" },
  { name: "STAAD Pro", level: "Structural analysis" },
  { name: "Revit", level: "BIM modelling" },
  { name: "Microsoft Excel", level: "Estimation & data" },
];

const courses = [
  "Rock Engineering — NPTEL",
  "Hydraulic Engineering — NPTEL",
  "Software Testing — NPTEL",
];

function AboutPage() {
  return (
    <>
      <section className="blueprint-grid">
        <div className="max-w-7xl mx-auto px-6 pt-16 pb-20">
          <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-[color:var(--oxide)]">
            01 — About
          </span>
          <h1 className="mt-6 font-serif text-5xl sm:text-7xl leading-[0.95] tracking-tight max-w-[18ch] text-balance">
            A student of structure, drawn to the quiet logic of <span className="italic">civic</span> work.
          </h1>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 pb-24">
        <div className="grid grid-cols-12 gap-10">
          <div className="col-span-12 lg:col-span-5">
            <div className="overflow-hidden rounded-md outline outline-1 -outline-offset-1 outline-black/5">
              <img
                src={portrait}
                alt="Portrait of Anshunathy S Kallingal"
                loading="lazy"
                width={1000}
                height={1250}
                className="w-full aspect-[4/5] object-cover"
              />
            </div>
            <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
              Anshunathy S Kallingal · Christ College of Engineering
            </p>
          </div>

          <div className="col-span-12 lg:col-span-7 lg:pl-8">
            <div className="prose-like space-y-6 text-lg leading-relaxed text-pretty max-w-[52ch]">
              <p>
                I'm a third-year B.Tech Civil Engineering student at APJ Abdul Kalam
                Technological University, studying at Christ College of Engineering in
                Irinjalakuda. I carry a CGPA of <strong>9.12</strong> and an appetite
                for the parts of engineering that don't always end up in textbooks.
              </p>
              <p>
                My interest sits at the meeting point of <em>construction project
                management</em> and <em>sustainable construction practice</em> — how we
                build, what we waste, and what we can recover. I think a lot about
                C&amp;D waste, about the second life of materials, and about water as
                infrastructure.
              </p>
              <p>
                Outside of coursework I write and journal — a habit that's shaped how
                I document field visits and present ideas at conclaves.
              </p>
            </div>

            <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 gap-10">
              <div>
                <h2 className="font-mono text-[10px] uppercase tracking-[0.25em] text-[color:var(--oxide)] mb-5">
                  Toolkit
                </h2>
                <ul className="space-y-3">
                  {skills.map((s) => (
                    <li key={s.name} className="flex justify-between border-b border-border pb-2">
                      <span className="text-base">{s.name}</span>
                      <span className="text-sm text-muted-foreground">{s.level}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="font-mono text-[10px] uppercase tracking-[0.25em] text-[color:var(--oxide)] mb-5">
                  Coursework
                </h2>
                <ul className="space-y-3">
                  {courses.map((c) => (
                    <li key={c} className="border-b border-border pb-2 text-base">{c}</li>
                  ))}
                </ul>
                <h2 className="font-mono text-[10px] uppercase tracking-[0.25em] text-[color:var(--oxide)] mt-10 mb-5">
                  Languages
                </h2>
                <p className="text-base">English &nbsp;·&nbsp; Malayalam</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EDUCATION */}
      <section className="bg-[color:var(--concrete)] text-[color:var(--bone)] border-y border-[color:var(--oxide)]/30">
        <div className="max-w-7xl mx-auto px-6 py-24">
          <h2 className="font-mono text-[10px] uppercase tracking-[0.3em] text-[color:var(--oxide)] mb-12">
            Education
          </h2>
          <div className="divide-y divide-[color:var(--bone)]/10">
            {[
              {
                years: "2023 — 2027",
                inst: "Christ College of Engineering, Irinjalakuda",
                role: "B.Tech, Civil Engineering",
                meta: "CGPA 9.12 / 10",
              },
              {
                years: "2022 — 2023",
                inst: "Vimala Central School, Thanissery",
                role: "12th CBSE · Computer Science stream",
                meta: "88.4% · Topper in Computer Science",
              },
            ].map((e) => (
              <div key={e.inst} className="grid grid-cols-12 gap-4 py-10">
                <div className="col-span-12 md:col-span-2 font-mono text-xs text-[color:var(--bone)]/50 pt-1">
                  {e.years}
                </div>
                <div className="col-span-12 md:col-span-6">
                  <h3 className="text-2xl font-medium tracking-tight">{e.inst}</h3>
                  <p className="font-serif italic text-base text-[color:var(--bone)]/70 mt-1">{e.role}</p>
                </div>
                <div className="col-span-12 md:col-span-4 md:text-right font-mono text-[11px] uppercase tracking-widest text-[color:var(--bone)]/60 pt-1">
                  {e.meta}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
