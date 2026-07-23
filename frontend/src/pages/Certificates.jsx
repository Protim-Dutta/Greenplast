import { Award, ShieldCheck, BadgeCheck, FileText, Leaf, ArrowUpRight, Download } from "lucide-react";
import PageHero from "@/components/site/PageHero";
import Reveal from "@/components/site/Reveal";
import { CERTIFICATES, IMAGES } from "@/lib/content";

const ICONS = { award: Award, shield: ShieldCheck, badge: BadgeCheck, file: FileText, leaf: Leaf };

export default function Certificates() {
  return (
    <>
      <PageHero
        eyebrow="Certifications"
        title="Certified. Tested. Trusted."
        subtitle="Quality you can verify — ISO, BIS and RoHS certifications along with our German partner's accolades. View or download each certificate below."
        image={IMAGES.brick}
      />

      <section className="py-20 md:py-28 bg-gp-bone">
        <div className="mx-auto max-w-[1400px] px-5 md:px-10">
          <div className="grid gap-6 md:grid-cols-2">
            {CERTIFICATES.map((c, i) => {
              const Icon = ICONS[c.icon] || FileText;
              return (
                <Reveal key={c.title} delay={i % 2}>
                  <div
                    data-testid={`certificate-card-${i}`}
                    className="group flex h-full flex-col rounded-3xl border border-gp-emerald/15 bg-white p-8 md:p-10 transition-colors duration-300 hover:border-gp-emerald"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gp-emerald/10 text-gp-emerald">
                        <Icon className="h-7 w-7" />
                      </span>
                      <span className="rounded-full bg-gp-emerald/8 px-3 py-1 text-xs font-semibold uppercase tracking-label text-gp-forest">
                        {c.year}
                      </span>
                    </div>

                    <h3 className="mt-6 font-display text-2xl md:text-3xl text-gp-ink leading-tight">{c.title}</h3>
                    <p className="mt-2 text-sm font-medium text-gp-steel">{c.issuer}</p>
                    <p className="mt-4 text-gp-ink/55 leading-relaxed flex-1">{c.desc}</p>

                    <div className="mt-8 flex flex-wrap gap-3">
                      <a
                        href={c.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-testid={`certificate-view-${i}`}
                        className="group/btn inline-flex items-center gap-2 rounded-full bg-gp-emerald px-6 py-3 text-sm font-semibold text-white hover:bg-gp-forest transition-colors duration-300"
                      >
                        View Certificate
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                      </a>
                      <a
                        href={c.url}
                        download
                        data-testid={`certificate-download-${i}`}
                        className="inline-flex items-center gap-2 rounded-full border border-gp-emerald/30 px-6 py-3 text-sm font-semibold text-gp-emerald hover:bg-gp-emerald/8 transition-colors duration-300"
                      >
                        <Download className="h-4 w-4" />
                        Download
                      </a>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
