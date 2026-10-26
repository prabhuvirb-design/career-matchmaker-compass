import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { INTERESTS, SKILLS, matchCareers } from "@/lib/careers";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Pathfinder — Explore Career Paths" },
      { name: "description", content: "Match your interests and skills to careers and see which skills to build next." },
      { property: "og:title", content: "Pathfinder — Explore Career Paths" },
      { property: "og:description", content: "Match your interests and skills to careers and see which skills to build next." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

function Chips({ items, sel, toggle }: { items: readonly string[]; sel: string[]; toggle: (s: string) => void }) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((i) => (
        <button key={i} onClick={() => toggle(i)} className={`chip ${sel.includes(i) ? "chip-on" : ""}`}>{i}</button>
      ))}
    </div>
  );
}

function Index() {
  const [interests, setI] = useState<string[]>([]);
  const [skills, setS] = useState<string[]>([]);
  const t = (set: typeof setI) => (v: string) => set((p) => (p.includes(v) ? p.filter((x) => x !== v) : [...p, v]));
  const results = interests.length || skills.length ? matchCareers(interests, skills).slice(0, 6) : [];

  return (
    <main className="mx-auto max-w-5xl px-6 py-16">
      <p className="font-mono text-sm uppercase tracking-widest text-primary">Pathfinder</p>
      <h1 className="font-display mt-2 text-5xl md:text-6xl">Where could your <em className="text-primary">interests</em> take you?</h1>
      <p className="mt-4 max-w-xl text-muted-foreground">Pick what excites you and what you're already good at. We'll suggest careers and the skills to build next.</p>

      <section className="mt-12 grid gap-10 md:grid-cols-2">
        <div><h2 className="font-display mb-4 text-2xl">1. Interests</h2><Chips items={INTERESTS} sel={interests} toggle={t(setI)} /></div>
        <div><h2 className="font-display mb-4 text-2xl">2. Current skills</h2><Chips items={SKILLS} sel={skills} toggle={t(setS)} /></div>
      </section>

      <section className="mt-16">
        <h2 className="font-display mb-6 text-3xl">Your matches</h2>
        {!results.length && <p className="text-muted-foreground">Select a few interests or skills to see suggestions.</p>}
        <div className="grid gap-5 md:grid-cols-2">
          {results.map((c) => (
            <article key={c.name} className="rounded-xl border bg-card p-6">
              <div className="flex items-baseline justify-between">
                <h3 className="font-display text-2xl">{c.name}</h3>
                <span className="font-mono text-primary">{c.score}%</span>
              </div>
              <div className="mt-2 h-1.5 rounded bg-muted"><div className="h-full rounded bg-primary" style={{ width: `${c.score}%` }} /></div>
              <p className="mt-3 text-sm text-muted-foreground">{c.blurb}</p>
              {c.have.length > 0 && <p className="mt-4 text-sm"><span className="font-semibold">You have:</span> {c.have.join(", ")}</p>}
              {c.gap.length > 0 && (
                <div className="mt-3">
                  <p className="text-sm font-semibold">Skills to develop:</p>
                  <div className="mt-2 flex flex-wrap gap-2">{c.gap.map((g) => <span key={g} className="rounded-full bg-accent px-3 py-1 text-xs text-accent-foreground">{g}</span>)}</div>
                </div>
              )}
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
