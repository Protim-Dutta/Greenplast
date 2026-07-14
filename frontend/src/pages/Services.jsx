import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import PageHero from "@/components/site/PageHero";
import Reveal from "@/components/site/Reveal";
import { SERVICES, IMAGES } from "@/lib/content";

export default function Services() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="From survey to warranty"
        subtitle="An end-to-end service that takes the guesswork out of buying windows and doors — measured, made and installed by specialists."
        image={IMAGES.door}
      />

      <section className="py-24 md:py-32 bg-gp-bone">
        <div className="mx-auto max-w-[1400px] px-5 md:px-10">
          <div className="grid gap-px overflow-hidden rounded-3xl border border-gp-emerald/15 bg-gp-emerald/10 md:grid-cols-2">
            {SERVICES.map((s, i) => (
              <Reveal key={s.no} delay={i % 2}>
                <div className="group bg-white p-8 md:p-12 h-full transition-colors duration-500 hover:bg-gp-forest">
                  <span className="font-display text-6xl md:text-7xl text-gp-emerald/25 transition-colors duration-500 group-hover:text-white/25">
                    {s.no}
                  </span>
                  <h3 className="mt-4 font-display text-2xl md:text-3xl text-gp-ink transition-colors duration-500 group-hover:text-white">
                    {s.title}
                  </h3>
                  <p className="mt-4 text-gp-ink/55 leading-relaxed transition-colors duration-500 group-hover:text-white/70">
                    {s.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gp-obsidian text-gp-bone py-24 md:py-32 gp-grain overflow-hidden">
        <div className="relative z-10 mx-auto max-w-[1400px] px-5 md:px-10 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <Reveal><p className="text-xs uppercase tracking-label text-gp-emerald mb-5">The GREENPLAST promise</p></Reveal>
            <Reveal delay={1}>
              <h2 className="font-display text-3xl md:text-5xl leading-[1.05]">
                One partner, accountable for the whole opening.
              </h2>
            </Reveal>
            <Reveal delay={2}>
              <p className="mt-6 max-w-xl text-white/60 text-lg leading-relaxed">
                Because we manufacture and install, there is no finger-pointing between vendors. From the first
                measurement to the final seal, one team owns the outcome — and the warranty.
              </p>
            </Reveal>
            <Reveal delay={3}>
              <Link
                to="/contact"
                className="group mt-9 inline-flex items-center gap-3 rounded-full bg-gp-emerald px-8 py-4 text-sm font-semibold text-white hover:bg-gp-emeraldDeep transition-colors duration-300"
              >
                Book a free site survey
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </Reveal>
          </div>
          <Reveal delay={2}>
            <div className="relative overflow-hidden rounded-3xl h-[360px] md:h-[480px]">
              <img src={IMAGES.interior3} alt="Installed window" className="h-full w-full object-cover" />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
