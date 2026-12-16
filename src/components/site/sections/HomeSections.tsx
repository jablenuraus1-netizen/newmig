import { useState } from "react";
import { brand, services, type Accent } from "@/content/site";
import { GlowCard, Reveal } from "../primitives";
import { accentClasses } from "../accent";

export function HeroSection({
  paused,
  onToggleMotion,
}: {
  paused: boolean;
  onToggleMotion: () => void;
}) {
  return (
    <section id="overview" className="mx-auto max-w-6xl px-6 pt-20 pb-16">
      <div className="flex items-center justify-between gap-4">
        <p className="eyebrow text-neon-cyan">{brand.tagline}</p>
        <button
          type="button"
          onClick={onToggleMotion}
          className="rounded-lg border border-border bg-card/70 px-3 py-1.5 font-mono text-xs text-muted-foreground hover:text-foreground"
        >
          {paused ? "Resume ambient motion" : "Pause ambient motion"}
        </button>
      </div>
      <h1 className="mt-5 max-w-4xl text-4xl font-semibold tracking-tight sm:text-6xl">
        <span className="text-gradient">{brand.name} — Search &amp; Growth Engine</span>
      </h1>
      <p className="mt-5 max-w-2xl text-base text-muted-foreground sm:text-lg">
        Map semantic authority, capture generative answer surfaces, and track measurable search
        outcomes across channels.
      </p>
      <div className="mt-8 flex flex-wrap gap-4">
        <a
          href="#capabilities"
          className="bg-gradient-neon rounded-xl px-5 py-3 text-sm font-semibold text-primary-foreground"
        >
          Explore capabilities
        </a>
        <a
          href="#contact"
          className="rounded-xl border border-border bg-card/70 px-5 py-3 text-sm font-medium text-foreground hover:bg-secondary/60"
        >
          Request audit demo
        </a>
      </div>
    </section>
  );
}

export function CapabilitiesSection() {
  return (
    <section id="capabilities" className="mx-auto max-w-6xl px-6 py-12">
      <Reveal>
        <h2 className="text-2xl font-semibold sm:text-3xl">Core Search Systems</h2>
      </Reveal>
      <div className="mt-6 grid gap-6 md:grid-cols-3">
        {services.slice(0, 3).map((item) => {
          const tone: Accent = item.accent;
          const badge = accentClasses[tone];
          return (
            <GlowCard key={item.title} className={badge.glow}>
              <span
                className={`inline-block rounded-md border px-2.5 py-1 font-mono text-xs ${badge.border} ${badge.bg} ${badge.text}`}
              >
                {tone.toUpperCase()}
              </span>
              <h3 className="mt-4 text-lg font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{item.description}</p>
            </GlowCard>
          );
        })}
      </div>
    </section>
  );
}

export function ContactDemoSection() {
  const [domain, setDomain] = useState("");
  const [submittedDomain, setSubmittedDomain] = useState<string | null>(null);

  return (
    <section id="contact" className="mx-auto max-w-6xl px-6 pt-12 pb-24">
      <GlowCard className={`max-w-2xl ${accentClasses.cyan.glow}`}>
        <h2 className="text-xl font-semibold">Workspace Preview Request</h2>
        <p className="mt-1 text-xs text-muted-foreground">
          Demo mode: no backend mailer is connected yet; submissions stay local in your browser.
        </p>
        <form
          className="mt-4 flex flex-col gap-3 sm:flex-row"
          onSubmit={(e) => {
            e.preventDefault();
            setSubmittedDomain(domain.trim() || "example.com");
          }}
        >
          <input
            type="text"
            value={domain}
            onChange={(e) => setDomain(e.target.value)}
            placeholder="Enter target domain (demo)"
            aria-label="Target domain"
            className="flex-1 rounded-xl border border-input bg-background/80 px-4 py-2.5 text-sm text-foreground"
          />
          <button
            type="submit"
            className="bg-gradient-neon rounded-xl px-5 py-2.5 text-sm font-semibold text-primary-foreground"
          >
            Preview status
          </button>
        </form>
        {submittedDomain && (
          <p className="mt-3 font-mono text-xs text-neon-cyan">
            Local demo preview queued for {submittedDomain} (no external request sent).
          </p>
        )}
      </GlowCard>
    </section>
  );
}
