import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import PageHero from "@/components/site/PageHero";
import { fadeUp, staggerParent } from "@/lib/motion";
import { CERTIFICATES, IMAGES } from "@/lib/content";

export default function Certificates() {
  return (
    <>
      <PageHero
        eyebrow="Certifications"
        title="Certified. Tested. Trusted."
        subtitle="Quality you can verify — ISO, BIS and RoHS certifications along with our German partner's accolades. Click any certificate to view the full document."
        image={IMAGES.brick}
      />

      <section className="py-20 md:py-28 bg-gp-bone">
        <div className="mx-auto max-w-[1400px] px-5 md:px-10">
          <motion.div
            variants={staggerParent}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
          >
            {CERTIFICATES.map((c, i) => (
              <motion.a
                key={c.label}
                href={c.url}
                target="_blank"
                rel="noopener noreferrer"
                variants={fadeUp}
                data-testid={`certificate-card-${i}`}
                className="group flex flex-col"
              >
                <div className="relative overflow-hidden rounded-2xl border border-gp-emerald/15 bg-white shadow-sm transition-all duration-500 group-hover:shadow-xl group-hover:border-gp-emerald">
                  <div className="aspect-[1/1.414] overflow-hidden">
                    <img
                      src={c.thumb}
                      alt={c.label}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-[900ms] ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gp-obsidian/0 group-hover:bg-gp-obsidian/25 transition-colors duration-500" />
                  <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 inline-flex items-center gap-2 rounded-full bg-white/95 px-5 py-2.5 text-sm font-semibold text-gp-forest opacity-0 scale-95 group-hover:opacity-100 group-hover:scale-100 transition-all duration-500">
                    View Certificate <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
                <p className="mt-4 text-center font-display text-lg text-gp-ink">{c.label}</p>
              </motion.a>
            ))}
          </motion.div>
        </div>
      </section>
    </>
  );
}
