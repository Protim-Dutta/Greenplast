import { motion } from "framer-motion";
import { Instagram, ArrowUpRight } from "lucide-react";
import PageHero from "@/components/site/PageHero";
import { fadeUp, staggerParent } from "@/lib/motion";
import { GALLERY, IMAGES, CONTACT } from "@/lib/content";

const HANDLE = "@_greenplast_";

const SPANS = [
  "md:col-span-7 md:row-span-2",
  "md:col-span-5",
  "md:col-span-5",
  "md:col-span-4",
  "md:col-span-4",
  "md:col-span-4",
  "md:col-span-6",
  "md:col-span-6",
  "md:col-span-12",
];

export default function Gallery() {
  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="Follow us on Instagram"
        subtitle="See our latest windows, doors and installations as they happen — straight from our Instagram feed. Tap any tile to view the posts."
        image={IMAGES.livingLight}
      />

      {/* Instagram CTA banner */}
      <section className="bg-gp-bone pt-16 md:pt-20">
        <div className="mx-auto max-w-[1400px] px-5 md:px-10">
          <a
            href={CONTACT.instagram}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="instagram-cta-banner"
            className="group flex flex-col sm:flex-row sm:items-center justify-between gap-6 rounded-3xl border border-gp-emerald/15 bg-white p-7 md:p-9 transition-colors duration-300 hover:border-gp-emerald"
          >
            <div className="flex items-center gap-5">
              <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-tr from-gp-steel to-gp-emerald text-white">
                <Instagram className="h-7 w-7" />
              </span>
              <div>
                <p className="font-display text-2xl md:text-3xl text-gp-ink">{HANDLE}</p>
                <p className="text-sm text-gp-ink/55 mt-1">Live posts, projects and behind-the-scenes on Instagram.</p>
              </div>
            </div>
            <span className="inline-flex items-center gap-2 rounded-full bg-gp-emerald px-7 py-3.5 text-sm font-semibold text-white group-hover:bg-gp-forest transition-colors duration-300">
              View on Instagram
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </a>
        </div>
      </section>

      {/* Instagram-linked tiles */}
      <section className="py-14 md:py-20 bg-gp-bone">
        <div className="mx-auto max-w-[1400px] px-5 md:px-10">
          <motion.div
            variants={staggerParent}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            className="grid gap-5 md:grid-cols-12 auto-rows-[220px] md:auto-rows-[240px]"
          >
            {GALLERY.map((g, i) => (
              <motion.a
                key={i}
                href={CONTACT.instagram}
                target="_blank"
                rel="noopener noreferrer"
                variants={fadeUp}
                data-testid={`gallery-item-${i}`}
                className={`group relative block overflow-hidden rounded-3xl ${SPANS[i % SPANS.length]}`}
              >
                <img
                  src={g.src}
                  alt={g.title}
                  className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gp-obsidian/80 via-gp-obsidian/10 to-transparent opacity-70 group-hover:opacity-100 transition-opacity duration-500" />
                <span className="absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/15 backdrop-blur-sm text-white opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
                  <Instagram className="h-5 w-5" />
                </span>
                <figcaption className="absolute bottom-0 left-0 p-6">
                  <span className="text-xs uppercase tracking-label text-gp-emerald">{g.cat}</span>
                  <p className="font-display text-2xl text-white">{g.title}</p>
                  <span className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-white/80 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    View on Instagram <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </figcaption>
              </motion.a>
            ))}
          </motion.div>

          <div className="mt-12 text-center">
            <a
              href={CONTACT.instagram}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="instagram-follow-button"
              className="group inline-flex items-center gap-3 rounded-full border border-gp-emerald px-8 py-4 text-sm font-semibold text-gp-emerald hover:bg-gp-emerald hover:text-white transition-colors duration-300"
            >
              <Instagram className="h-4 w-4" />
              Follow {HANDLE}
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
