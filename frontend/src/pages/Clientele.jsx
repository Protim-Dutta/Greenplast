import PageHero from "@/components/site/PageHero";
import Reveal from "@/components/site/Reveal";
import { CLIENTELE, IMAGES } from "@/lib/content";

export default function Clientele() {
  return (
    <>
      <PageHero
        eyebrow="Clientele"
        title="Trusted across projects"
        subtitle={CLIENTELE.intro}
        image={IMAGES.facade2}
      />

      <section className="py-24 md:py-32 bg-gp-bone">
        <div className="mx-auto max-w-[1400px] px-5 md:px-10">
          <div className="grid gap-6 md:grid-cols-2">
            {CLIENTELE.segments.map((s, i) => (
              <Reveal key={s.title} delay={i % 2}>
                <div className="rounded-3xl border border-gp-emerald/15 bg-white p-8 md:p-10 h-full">
                  <span className="font-display text-5xl text-gp-emerald/20">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-4 font-display text-2xl md:text-3xl text-gp-ink">{s.title}</h3>
                  <p className="mt-3 text-gp-ink/55 leading-relaxed">{s.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gp-obsidian text-gp-bone py-20 md:py-28 gp-grain overflow-hidden">
        <div className="relative z-10 mx-auto max-w-[1400px] px-5 md:px-10">
          <Reveal><p className="text-xs uppercase tracking-label text-gp-emerald mb-8 text-center">Partners &amp; associations</p></Reveal>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-px bg-white/10 rounded-3xl overflow-hidden">
            {CLIENTELE.logos.map((l, i) => (
              <Reveal key={l} delay={i % 3}>
                <div className="flex items-center justify-center bg-gp-obsidian px-4 py-10 h-full text-center">
                  <span className="font-display text-lg text-white/70">{l}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
