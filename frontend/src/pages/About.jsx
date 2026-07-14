import { Link } from "react-router-dom";
import { ArrowRight, ShieldCheck, Leaf, Volume2, Thermometer } from "lucide-react";
import PageHero from "@/components/site/PageHero";
import Reveal from "@/components/site/Reveal";
import Marquee from "@/components/site/Marquee";
import { ABOUT, BENEFITS, IMAGES, CONTACT } from "@/lib/content";

const ICONS = [ShieldCheck, Volume2, Thermometer, Leaf, ShieldCheck, Leaf];

function Block({ id, eyebrow, title, children, image, flip }) {
  return (
    <section id={id} className="scroll-mt-24 py-20 md:py-28 border-b border-gp-emerald/10">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10 grid lg:grid-cols-12 gap-12 items-center">
        <div className={`lg:col-span-6 ${flip ? "lg:order-2" : ""}`}>
          <Reveal>
            <p className="text-xs uppercase tracking-label text-gp-emerald mb-5">{eyebrow}</p>
          </Reveal>
          <Reveal delay={1}>
            <h2 className="font-display text-3xl md:text-5xl leading-[1.05] text-gp-ink">{title}</h2>
          </Reveal>
          <Reveal delay={2}>
            <div className="mt-6 space-y-5 text-lg text-gp-ink/60 leading-relaxed">{children}</div>
          </Reveal>
        </div>
        {image && (
          <div className={`lg:col-span-6 ${flip ? "lg:order-1" : ""}`}>
            <Reveal delay={2}>
              <div className="relative overflow-hidden rounded-3xl h-[320px] md:h-[460px]">
                <img src={image} alt={title} className="h-full w-full object-cover" />
              </div>
            </Reveal>
          </div>
        )}
      </div>
    </section>
  );
}

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Engineering brighter homes"
        subtitle="GREENPLAST INDIA — a JB Group venture bringing German-engineered uPVC windows and doors to the Indian home."
        image={IMAGES.brick}
      />

      <Block id="jb-group" eyebrow="Our Business · JB Group" title="Rooted in decades of manufacturing" image={IMAGES.facade2}>
        <p>{ABOUT.jbGroup}</p>
        <p>{ABOUT.kommerling}</p>
      </Block>

      <Block id="mission-vision" eyebrow="Mission & Vision" title="What drives us forward" image={IMAGES.interior1} flip>
        <p><span className="font-semibold text-gp-ink">Mission — </span>{ABOUT.mission}</p>
        <p><span className="font-semibold text-gp-ink">Vision — </span>{ABOUT.vision}</p>
      </Block>

      <section id="upvc-benefits" className="scroll-mt-24 bg-gp-obsidian text-gp-bone py-24 md:py-32 gp-grain overflow-hidden">
        <div className="relative z-10 mx-auto max-w-[1400px] px-5 md:px-10">
          <Reveal><p className="text-xs uppercase tracking-label text-gp-emerald mb-5">uPVC &amp; its Benefits</p></Reveal>
          <Reveal delay={1}>
            <h2 className="font-display text-3xl md:text-5xl leading-[1.05] max-w-3xl">A material engineered for the modern home.</h2>
          </Reveal>
          <Reveal delay={2}>
            <p className="mt-6 max-w-2xl text-white/60 text-lg leading-relaxed">{ABOUT.benefitsIntro}</p>
          </Reveal>
          <div className="mt-16 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {BENEFITS.map((b, i) => {
              const Icon = ICONS[i % ICONS.length];
              return (
                <Reveal key={b.title} delay={i % 3}>
                  <div className="border-t border-white/10 pt-6">
                    <Icon className="h-7 w-7 text-gp-emerald" />
                    <h3 className="mt-4 font-display text-2xl text-white">{b.title}</h3>
                    <p className="mt-2 text-white/55">{b.desc}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <Block id="why-greenplast" eyebrow="Why Greenplast Windows?" title="Precision, not carpentry" image={IMAGES.glass} flip>
        <p>
          Every GREENPLAST window and door is scientifically produced in electronically controlled facilities using
          lead-free, multi-chamber KÖMMERLING profiles. Precision-welded corners, fully-gasketed sashes and European
          hardware deliver a fit that stays true — no warping, rusting or repainting.
        </p>
        <p>
          The result is a window that keeps weather out, silence in, and energy bills down — custom-engineered to the
          millimetre for your opening.
        </p>
      </Block>

      <section id="certifications" className="scroll-mt-24 py-20 md:py-28">
        <div className="mx-auto max-w-[1400px] px-5 md:px-10">
          <Reveal><p className="text-xs uppercase tracking-label text-gp-emerald mb-5">Certifications</p></Reveal>
          <Reveal delay={1}>
            <h2 className="font-display text-3xl md:text-5xl leading-[1.05] text-gp-ink max-w-3xl">Quality you can verify.</h2>
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {["German KÖMMERLING Profiles", "Lead-Free uPVC Compound", "ISO Quality Processes", "Toughened Safety Glass"].map((c, i) => (
              <Reveal key={c} delay={i}>
                <div className="rounded-3xl border border-gp-emerald/15 bg-white p-8 h-full">
                  <ShieldCheck className="h-8 w-8 text-gp-emerald" />
                  <h3 className="mt-5 font-display text-xl text-gp-ink">{c}</h3>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Marquee dark />

      <section className="bg-gp-forest text-gp-bone py-20 md:py-28">
        <div className="mx-auto max-w-[1400px] px-5 md:px-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <h2 className="font-display text-3xl md:text-5xl max-w-2xl leading-[1.05]">Ready to brighten your home?</h2>
          <Link
            to="/contact"
            className="group inline-flex items-center gap-3 rounded-full bg-gp-emerald px-8 py-4 text-sm font-semibold text-white hover:bg-gp-emeraldDeep transition-colors duration-300"
          >
            Get An Enquiry
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </section>
    </>
  );
}
