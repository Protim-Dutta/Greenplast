import { motion } from "framer-motion";
import PageHero from "@/components/site/PageHero";
import { fadeUp, staggerParent } from "@/lib/motion";
import { GALLERY, IMAGES } from "@/lib/content";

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
        title="Light, framed beautifully"
        subtitle="A look at GREENPLAST windows and doors in real homes and buildings — where daylight meets design."
        image={IMAGES.livingLight}
      />

      <section className="py-20 md:py-28 bg-gp-bone">
        <div className="mx-auto max-w-[1400px] px-5 md:px-10">
          <motion.div
            variants={staggerParent}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            className="grid gap-5 md:grid-cols-12 auto-rows-[220px] md:auto-rows-[240px]"
          >
            {GALLERY.map((g, i) => (
              <motion.figure
                key={i}
                variants={fadeUp}
                data-testid={`gallery-item-${i}`}
                className={`group relative overflow-hidden rounded-3xl ${SPANS[i % SPANS.length]}`}
              >
                <img
                  src={g.src}
                  alt={g.title}
                  className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gp-obsidian/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <figcaption className="absolute bottom-0 left-0 p-6 translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  <span className="text-xs uppercase tracking-label text-gp-emerald">{g.cat}</span>
                  <p className="font-display text-2xl text-white">{g.title}</p>
                </figcaption>
              </motion.figure>
            ))}
          </motion.div>
        </div>
      </section>
    </>
  );
}
