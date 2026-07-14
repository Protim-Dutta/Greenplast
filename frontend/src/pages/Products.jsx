import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import PageHero from "@/components/site/PageHero";
import Reveal from "@/components/site/Reveal";
import Marquee from "@/components/site/Marquee";
import { PRODUCTS, IMAGES } from "@/lib/content";

export default function Products() {
  return (
    <>
      <PageHero
        eyebrow="Products"
        title="Windows, doors and everything between"
        subtitle="A complete range of custom-engineered uPVC systems, glass and finishes — built for Indian homes and weather."
        image={IMAGES.casement}
      />

      {PRODUCTS.map((p, idx) => (
        <section
          key={p.slug}
          id={p.slug}
          className={`scroll-mt-24 py-20 md:py-28 border-b border-gp-emerald/10 ${idx % 2 ? "bg-white" : "bg-gp-bone"}`}
        >
          <div className="mx-auto max-w-[1400px] px-5 md:px-10 grid lg:grid-cols-12 gap-12 items-start">
            <div className={`lg:col-span-6 ${idx % 2 ? "lg:order-2" : ""}`}>
              <Reveal>
                <div className="relative overflow-hidden rounded-3xl h-[340px] md:h-[520px] group">
                  <img
                    src={p.image}
                    alt={p.name}
                    className="h-full w-full object-cover transition-transform duration-[900ms] group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gp-obsidian/40 to-transparent" />
                  <span className="absolute top-6 left-6 rounded-full bg-white/90 px-4 py-1.5 text-xs font-semibold uppercase tracking-label text-gp-forest">
                    {p.tag}
                  </span>
                </div>
              </Reveal>
            </div>

            <div className={`lg:col-span-6 ${idx % 2 ? "lg:order-1" : ""}`}>
              <Reveal>
                <p className="text-xs uppercase tracking-label text-gp-emerald mb-4">
                  {String(idx + 1).padStart(2, "0")} · {p.tag}
                </p>
              </Reveal>
              <Reveal delay={1}>
                <h2 className="font-display text-4xl md:text-5xl leading-[1.03] text-gp-ink">{p.name}</h2>
              </Reveal>
              <Reveal delay={2}>
                <p className="mt-5 text-lg text-gp-ink/60 leading-relaxed">{p.short}</p>
              </Reveal>
              <div className="mt-8 space-y-5">
                {p.variants.map((v, i) => (
                  <Reveal key={v.name} delay={i % 3}>
                    <div className="flex gap-4">
                      <span className="mt-1 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gp-emerald/12 text-gp-emerald">
                        <Check className="h-3.5 w-3.5" />
                      </span>
                      <div>
                        <h3 className="font-semibold text-gp-ink">{v.name}</h3>
                        <p className="text-sm text-gp-ink/55 mt-0.5">{v.desc}</p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
              <Reveal delay={2}>
                <Link
                  to="/contact"
                  data-testid={`product-enquire-${p.slug}`}
                  className="group mt-9 inline-flex items-center gap-3 rounded-full border border-gp-emerald px-7 py-3.5 text-sm font-semibold text-gp-emerald hover:bg-gp-emerald hover:text-white transition-colors duration-300"
                >
                  Enquire about {p.name}
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </Reveal>
            </div>
          </div>
        </section>
      ))}

      <Marquee dark />
    </>
  );
}
