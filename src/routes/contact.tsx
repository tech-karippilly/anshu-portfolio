import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Anshunathy S Kallingal" },
      { name: "description", content: "Get in touch with Anshunathy S Kallingal — email, phone, LinkedIn and Thrissur address." },
      { property: "og:title", content: "Contact — Anshunathy S Kallingal" },
      { property: "og:description", content: "For internships, collaborations and student-led construction initiatives." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <section className="blueprint-grid min-h-[80vh]">
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-32">
        <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-[color:var(--oxide)]">
          03 — Contact
        </span>
        <h1 className="mt-6 font-serif text-5xl sm:text-7xl lg:text-8xl leading-[0.95] tracking-tight max-w-[18ch] text-balance">
          Let's talk about something <span className="italic">worth building</span>.
        </h1>

        <div className="mt-20 grid grid-cols-12 gap-8">
          <div className="col-span-12 md:col-span-7 space-y-10">
            {[
              { label: "Email", value: "skallingalanshu05@gmail.com", href: "mailto:skallingalanshu05@gmail.com" },
              { label: "Phone", value: "+91 79072 13871", href: "tel:+917907213871" },
              { label: "LinkedIn", value: "anshunathy-s-kallingal", href: "https://www.linkedin.com/in/anshunathy-s-kallingal-" },
            ].map((c) => (
              <a
                key={c.label}
                href={c.href}
                target={c.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="block group border-b border-border pb-5"
              >
                <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground mb-2">
                  {c.label}
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-serif text-3xl sm:text-4xl group-hover:text-[color:var(--oxide)] transition-colors">
                    {c.value}
                  </span>
                  <span className="text-xl group-hover:text-[color:var(--oxide)] group-hover:translate-x-1 transition-transform">↗</span>
                </div>
              </a>
            ))}
          </div>

          <div className="col-span-12 md:col-span-5 md:pl-12">
            <div className="border border-border rounded-md p-8 bg-card">
              <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground mb-3">
                Studio
              </div>
              <p className="font-serif text-2xl leading-snug">
                Kallingal House<br />
                Karalam, Thrissur<br />
                Kerala, India
              </p>
              <div className="mt-10 font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground mb-3">
                Currently
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Open to internships, research collaborations and student-led
                construction initiatives focused on sustainability and structural
                design.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
