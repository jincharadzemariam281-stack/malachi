import { useMemo, useState } from "react";

type PulseState = "steady" | "critical" | "overclocked" | "miracle";
type Accent = "cyan" | "violet" | "rose";

type Surgeon = {
  id: number;
  codename: string;
  specialty: string;
  quote: string;
  pulse: PulseState;
  accent: Accent;
  stats: {
    surgeries: number;
    precision: number;
    saves: number;
  };
  tags: string[];
};

const surgeons: Surgeon[] = [
  {
    id: 1,
    codename: "DR. SYNAPSE",
    specialty: "Neural Architect",
    quote: "❝ I stitch storms into silence. ❞",
    pulse: "steady",
    accent: "cyan",
    stats: { surgeries: 932, precision: 99.4, saves: 418 },
    tags: ["neurosurgeon", "cold genius", "clinical romance"],
  },
  {
    id: 2,
    codename: "DR. HEMLOCK",
    specialty: "Midnight Trauma Specialist",
    quote: "❝ If your mind fractures, I become the blade. ❞",
    pulse: "critical",
    accent: "violet",
    stats: { surgeries: 687, precision: 98.2, saves: 301 },
    tags: ["dark medical", "protective", "possessive"],
  },
  {
    id: 3,
    codename: "DR. HALO-9",
    specialty: "Cybernetic Cortex Engineer",
    quote: "❝ Your memories are safe in my hands. ❞",
    pulse: "overclocked",
    accent: "rose",
    stats: { surgeries: 1201, precision: 99.9, saves: 572 },
    tags: ["sci-med", "android", "obsessive healer"],
  },
];

const accentStyles: Record<Accent, { glow: string; border: string; text: string; chip: string }> = {
  cyan: {
    glow: "from-cyan-500/20 via-cyan-500/5 to-transparent",
    border: "border-cyan-400/40",
    text: "text-cyan-300",
    chip: "bg-cyan-500/15 text-cyan-200 border-cyan-400/30",
  },
  violet: {
    glow: "from-violet-500/20 via-violet-500/5 to-transparent",
    border: "border-violet-400/40",
    text: "text-violet-300",
    chip: "bg-violet-500/15 text-violet-200 border-violet-400/30",
  },
  rose: {
    glow: "from-rose-500/20 via-rose-500/5 to-transparent",
    border: "border-rose-400/40",
    text: "text-rose-300",
    chip: "bg-rose-500/15 text-rose-200 border-rose-400/30",
  },
};

const pulseVariants: PulseState[] = ["steady", "critical", "overclocked", "miracle"];

export default function NeuroProfileShowcase() {
  const [selected, setSelected] = useState<Surgeon>(surgeons[0]);
  const [pulse, setPulse] = useState<PulseState>(surgeons[0].pulse);

  const phaseText = useMemo(() => {
    switch (pulse) {
      case "steady":
        return "Vitals stable • Incision confidence high";
      case "critical":
        return "Red-line protocol • Hands never shake";
      case "overclocked":
        return "Neural array online • Thought-speed surgery";
      case "miracle":
        return "Impossible outcome • Patient walks at dawn";
    }
  }, [pulse]);

  const style = accentStyles[selected.accent];

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#04050a] text-white">
      <div className="pointer-events-none absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(0,255,255,0.09)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,255,0.09)_1px,transparent_1px)] [background-size:42px_42px]" />

      <div className={`pointer-events-none absolute -top-40 left-1/2 h-[34rem] w-[34rem] -translate-x-1/2 rounded-full bg-gradient-to-b ${style.glow} blur-3xl`} />

      <section className="relative z-10 mx-auto max-w-5xl px-4 py-10 md:py-16">
        <header className="mb-10 text-center">
          <p className="mb-3 text-xs uppercase tracking-[0.35em] text-zinc-400">Janitor.ai • Profile Skin</p>
          <h1 className="text-3xl font-black tracking-tight md:text-5xl">
            <span className={style.text}>NEUROSURGEON</span> // CHARACTER VAULT
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-zinc-400 md:text-base">
            A cinematic doctor-themed profile deck for roleplay: precision, obsession, and surgical elegance.
          </p>
        </header>

        <div className="mb-8 flex flex-wrap justify-center gap-2">
          {surgeons.map((surgeon) => {
            const s = accentStyles[surgeon.accent];
            const active = selected.id === surgeon.id;
            return (
              <button
                key={surgeon.id}
                onClick={() => {
                  setSelected(surgeon);
                  setPulse(surgeon.pulse);
                }}
                className={[
                  "rounded-xl border px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] transition duration-300 md:text-sm",
                  active
                    ? `${s.border} ${s.text} bg-white/5 shadow-[0_0_28px_rgba(255,255,255,0.09)]`
                    : "border-zinc-800 text-zinc-500 hover:border-zinc-600 hover:text-zinc-300",
                ].join(" ")}
              >
                {surgeon.codename}
              </button>
            );
          })}
        </div>

        <article className={`rounded-2xl border ${style.border} bg-black/45 p-6 shadow-2xl backdrop-blur md:p-8`}>
          <div className="grid gap-8 md:grid-cols-[1.5fr_1fr]">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-zinc-500">Specialist ID</p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight md:text-4xl">{selected.codename}</h2>
              <p className={`mt-2 text-sm font-semibold uppercase tracking-[0.16em] ${style.text}`}>{selected.specialty}</p>

              <blockquote className="mt-6 border-l-2 border-white/20 pl-4 text-lg italic text-zinc-200">
                {selected.quote}
              </blockquote>

              <div className="mt-6 flex flex-wrap gap-2">
                {selected.tags.map((tag) => (
                  <span key={tag} className={`rounded-full border px-3 py-1 text-xs uppercase tracking-wider ${style.chip}`}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-4 rounded-xl border border-white/10 bg-white/[0.03] p-5">
              <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">Mood Controller</p>
              <div className="grid grid-cols-2 gap-2">
                {pulseVariants.map((p) => (
                  <button
                    key={p}
                    onClick={() => setPulse(p)}
                    className={[
                      "rounded-lg border px-3 py-2 text-xs font-semibold uppercase tracking-wider transition",
                      pulse === p ? `${style.border} ${style.text} bg-white/5` : "border-zinc-700 text-zinc-400 hover:text-zinc-200",
                    ].join(" ")}
                  >
                    {p}
                  </button>
                ))}
              </div>

              <div className="rounded-lg border border-white/10 bg-black/40 p-3">
                <p className="text-[0.68rem] uppercase tracking-[0.18em] text-zinc-500">Current Phase</p>
                <p className="mt-1 text-sm text-zinc-200">{phaseText}</p>
              </div>
            </div>
          </div>

          <div className="mt-8 grid gap-3 md:grid-cols-3">
            <Metric label="Surgeries" value={selected.stats.surgeries.toLocaleString()} />
            <Metric label="Precision" value={`${selected.stats.precision}%`} />
            <Metric label="Lives Saved" value={selected.stats.saves.toLocaleString()} />
          </div>
        </article>

        <footer className="mt-10 text-center text-xs uppercase tracking-[0.2em] text-zinc-500">
          ✦ Crafted for Janitor.ai doctor personas ✦
        </footer>
      </section>
    </main>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-white/10 bg-white/[0.02] p-4">
      <p className="text-[0.68rem] uppercase tracking-[0.18em] text-zinc-500">{label}</p>
      <p className="mt-2 text-2xl font-black tracking-tight">{value}</p>
    </div>
  );
}
