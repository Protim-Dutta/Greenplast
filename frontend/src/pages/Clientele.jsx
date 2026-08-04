import { motion } from "framer-motion";
import PageHero from "@/components/site/PageHero";
import { fadeUp, staggerParent } from "@/lib/motion";
import { CLIENTELE, CLIENTS, IMAGES } from "@/lib/content";

// Give each client an initial-based monogram in a brand tile
function monogram(name) {
  const clean = name.replace(/[^A-Za-z0-9 .]/g, "");
  const parts = clean.split(" ").filter(Boolean);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[1][0]).toUpperCase();
}

export default function Clientele() {
  return (
    <>
      <PageHero
        eyebrow="Clientele"
        title="Trusted across India"
        subtitle={CLIENTELE.intro}
        image={IMAGES.facade2}
      />

      <section className="py-20 md:py-28 bg-gp-bone">
        <div className="mx-auto max-w-[1400px] px-5 md:px-10">
          <motion.div
            variants={staggerParent}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {CLIENTS.map((c, i) => (
              <motion.div
                key={c.name}
                variants={fadeUp}
                data-testid={`client-card-${i}`}
                className="group flex gap-5 rounded-3xl border border-gp-emerald/15 bg-white p-6 md:p-7 transition-colors duration-300 hover:border-gp-emerald"
              >
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-tr from-gp-steel to-gp-emerald text-white font-display text-lg">
                  {monogram(c.name)}
                </span>
                <div>
                  <h3 className="font-display text-xl text-gp-ink leading-tight">{c.name}</h3>
                  <p className="mt-1.5 text-sm text-gp-ink/55 leading-relaxed">{c.note}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </>
  );
}
