import { createFileRoute, Link } from "@tanstack/react-router";
import heroBridge from "@/assets/hero-bridge.jpg";
import bridgeWide from "@/assets/bridge-wide.jpg";

export const Route = createFileRoute("/")({
  component: IndexPage,
});

function IndexPage() {
  return (
    <div className="w-full bg-[color:var(--ink)] text-[color:var(--bone)] px-4 md:px-8 lg:px-12 py-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-4">

        {/* HERO TILE */}
        <div className="md:col-span-8 bg-[color:var(--concrete)] p-8 md:p-12 flex flex-col justify-between border border-[color:var(--oxide)]/30 min-h-[440px] relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4">
            <div className="flex items-center gap-2 px-3 py-1 bg-[color:var(--oxide)] rounded-full">
              <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
              <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-[color:var(--bone)]">
                Available 2026
              </span>
            </div>
          </div>
          <div className="space-y-4">
            <span className="text-[color:var(--oxide)] text-sm uppercase tracking-widest font-bold">
              Portfolio // 024
            </span>
            <h1
              className="font-serif italic text-[color:var(--bone)] text-5xl md:text-7xl leading-[0.95] tracking-tight"
            >
              Structural integrity
              <br />
              meets architectural{" "}
              <span className="text-[color:var(--oxide)]">finesse.</span>
            </h1>
          </div>
          <div className="max-w-md mt-8">
            <p className="text-[color:var(--bone)]/70 text-sm leading-relaxed">
              I'm <span className="text-[color:var(--bone)] font-bold">Anshunathy</span>, a
              third-year B.Tech student at Christ College of Engineering. Architecting the
              intersection of structure and sustainability.
            </p>
          </div>
        </div>

        {/* STAT TILES */}
        <div className="md:col-span-4 grid grid-rows-2 gap-4">
          <div className="bg-[color:var(--bone)] p-8 border border-white/10 flex flex-col justify-center">
            <span className="text-[color:var(--ink)]/50 text-[10px] uppercase tracking-widest block mb-2 font-bold">
              Academic Standing
            </span>
            <div className="flex items-baseline gap-2">
              <span className="font-serif italic text-[color:var(--ink)] text-6xl font-light">9.12</span>
              <span className="text-[color:var(--ink)]/40 text-xl font-medium">/10</span>
            </div>
            <span className="text-[color:var(--ink)]/60 text-xs mt-1">Cumulative Grade Point Avg.</span>
          </div>
          <div className="bg-[color:var(--oxide)] p-8 flex flex-col justify-center text-[color:var(--bone)]">
            <span className="text-[color:var(--bone)]/60 text-[10px] uppercase tracking-widest block mb-2 font-bold">
              Based In
            </span>
            <h3 className="font-serif italic text-4xl leading-none">Thrissur, Kerala</h3>
            <div className="mt-4 h-px w-12 bg-white/30" />
          </div>
        </div>

        {/* DISCIPLINE TILES */}
        <div className="md:col-span-3 bg-[color:var(--ink)] border border-[color:var(--oxide)]/30 p-6 hover:bg-[color:var(--concrete)] transition-colors">
          <span className="text-[color:var(--oxide)] text-[10px] font-bold tracking-widest">01 // DISCIPLINE</span>
          <h4 className="font-serif italic text-[color:var(--bone)] text-2xl mt-4 mb-3">Structural Design</h4>
          <p className="text-[color:var(--bone)]/60 text-xs leading-relaxed">
            Reinforced concrete and steel framing analysis using STAAD Pro industrial standards.
          </p>
        </div>

        <div className="md:col-span-3 bg-[color:var(--ink)] border border-[color:var(--oxide)]/30 p-6 hover:bg-[color:var(--concrete)] transition-colors">
          <span className="text-[color:var(--oxide)] text-[10px] font-bold tracking-widest">02 // DISCIPLINE</span>
          <h4 className="font-serif italic text-[color:var(--bone)] text-2xl mt-4 mb-3">Sustainable Const.</h4>
          <p className="text-[color:var(--bone)]/60 text-xs leading-relaxed">
            Reframing demolition waste as high-value resources for circular building cycles.
          </p>
        </div>

        <div className="md:col-span-6 bg-[color:var(--bone)] p-6 flex items-center justify-between overflow-hidden relative group">
          <div className="relative z-10">
            <span className="text-[color:var(--ink)]/50 text-[10px] font-bold tracking-widest">03 // DISCIPLINE</span>
            <h4 className="font-serif italic text-[color:var(--ink)] text-2xl mt-4 leading-tight">
              Site Practice &amp; Field Study
            </h4>
            <p className="text-[color:var(--ink)]/70 text-xs mt-2 max-w-[40ch]">
              Hands-on analysis of major PWD bridge projects across the district.
            </p>
          </div>
          <div className="opacity-10 group-hover:scale-110 transition-transform">
            <svg width="120" height="120" viewBox="0 0 24 24" fill="none" stroke="#0f1b3d" strokeWidth="0.5" aria-hidden>
              <path d="M3 21h18M3 10h18M5 10v11M9 10v11M13 10v11M17 10v11M3 10l9-7 9 7" />
            </svg>
          </div>
        </div>

        {/* FEATURED WORK */}
        <article className="md:col-span-7 bg-[color:var(--concrete)] p-8 relative">
          <div className="flex justify-between items-start mb-8">
            <div>
              <span className="text-[color:var(--oxide)] text-[10px] font-bold tracking-widest block mb-2 uppercase">
                Selected Field Work
              </span>
              <h3 className="font-serif italic text-[color:var(--bone)] text-3xl">PWD Bridges Section</h3>
            </div>
            <span className="text-[color:var(--bone)]/30 text-[10px] font-mono tracking-tighter">JUN 2025</span>
          </div>
          <div className="aspect-video w-full relative border border-white/5 overflow-hidden">
            <img src={heroBridge} alt="Bridge pier study" loading="lazy" className="absolute inset-0 size-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[color:var(--ink)]/60 to-transparent" />
          </div>
          <p className="mt-4 text-[color:var(--bone)]/70 text-xs">
            Field internship focusing on Chirakkal, Puthur &amp; Kolangatukara bridge sections.
          </p>
        </article>

        <article className="md:col-span-5 bg-[color:var(--ink)] border border-[color:var(--oxide)]/30 p-8 flex flex-col justify-between">
          <div>
            <div className="flex gap-2 mb-6">
              <span className="text-[9px] border border-[color:var(--oxide)] text-[color:var(--oxide)] px-2 py-0.5 rounded-full uppercase tracking-widest">Research</span>
              <span className="text-[9px] border border-[color:var(--oxide)] text-[color:var(--oxide)] px-2 py-0.5 rounded-full uppercase tracking-widest">Concept</span>
            </div>
            <h3 className="font-serif italic text-[color:var(--bone)] text-3xl leading-tight">
              Rethinking
              <br />
              Demolition
            </h3>
            <p className="text-[color:var(--bone)]/60 text-sm mt-4 leading-relaxed">
              Selected for the City Finale of the Bharat Nav-Nirman challenge for resource
              recovery innovations.
            </p>
          </div>
          <Link
            to="/work"
            className="mt-8 w-full py-4 bg-[color:var(--oxide)] text-[color:var(--bone)] text-[10px] font-bold uppercase tracking-widest hover:bg-[color:var(--bone)] hover:text-[color:var(--ink)] transition-all text-center"
          >
            View Case Study
          </Link>
        </article>

        {/* WIDE IMAGE BAND */}
        <div className="md:col-span-12 bg-[color:var(--concrete)] border border-[color:var(--oxide)]/30 overflow-hidden relative aspect-[16/6]">
          <img src={bridgeWide} alt="Highway bridge over a river" loading="lazy" className="absolute inset-0 size-full object-cover opacity-80" />
          <div className="absolute inset-0 bg-gradient-to-r from-[color:var(--ink)]/80 via-transparent to-[color:var(--ink)]/40" />
          <div className="absolute inset-0 p-8 md:p-12 flex flex-col justify-between">
            <span className="text-[color:var(--oxide)] text-[10px] font-bold tracking-widest uppercase">Plate 02 — Span Study</span>
            <div className="flex items-end justify-between">
              <h3 className="font-serif italic text-[color:var(--bone)] text-3xl md:text-5xl max-w-[20ch] leading-[1]">
                The slow craft of building things that last.
              </h3>
              <Link to="/about" className="text-[10px] uppercase tracking-widest text-[color:var(--bone)] border-b border-[color:var(--bone)]/40 hover:border-[color:var(--oxide)] hover:text-[color:var(--oxide)] transition-colors">
                About Anshunathy →
              </Link>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
