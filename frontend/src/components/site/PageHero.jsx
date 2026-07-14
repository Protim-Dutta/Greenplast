import { motion } from "framer-motion";
import { maskLine, fadeUp } from "@/lib/motion";

export default function PageHero({ eyebrow, title, subtitle, image }) {
  const words = title.split(" ");
  return (
    <section className="relative overflow-hidden bg-gp-obsidian text-gp-bone pt-36 pb-20 md:pt-44 md:pb-28 gp-grain">
      {image && (
        <div className="absolute inset-0 z-0">
          <img src={image} alt="" className="h-full w-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-t from-gp-obsidian via-gp-obsidian/80 to-gp-obsidian/40" />
        </div>
      )}
      <div className="relative z-10 mx-auto max-w-[1400px] px-5 md:px-10">
        {eyebrow && (
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="text-xs uppercase tracking-label text-gp-emerald mb-6"
          >
            {eyebrow}
          </motion.p>
        )}
        <h1 className="font-display text-5xl md:text-7xl lg:text-8xl leading-[0.95]">
          {words.map((w, i) => (
            <span key={i} className="inline-block overflow-hidden align-bottom mr-[0.25em]">
              <motion.span
                className="inline-block"
                variants={maskLine}
                custom={i}
                initial="hidden"
                animate="show"
              >
                {w}
              </motion.span>
            </span>
          ))}
        </h1>
        {subtitle && (
          <motion.p
            variants={fadeUp}
            custom={2}
            initial="hidden"
            animate="show"
            className="mt-7 max-w-2xl text-lg text-white/60"
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </section>
  );
}
