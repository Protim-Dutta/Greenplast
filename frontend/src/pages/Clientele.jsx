import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { HardHat, ArrowRight } from "lucide-react";
import { maskLine, fadeUp } from "@/lib/motion";
import { IMAGES, CONTACT } from "@/lib/content";

const TITLE = ["Coming", "Soon"];

export default function Clientele() {
  return (
    <section className="relative min-h-[100svh] flex items-center overflow-hidden bg-gp-obsidian text-gp-bone gp-grain pt-32 pb-20">
      <div className="absolute inset-0 z-0">
        <img src={IMAGES.facade2} alt="" className="h-full w-full object-cover opacity-25" />
        <div className="absolute inset-0 bg-gradient-to-t from-gp-obsidian via-gp-obsidian/85 to-gp-obsidian/60" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1400px] px-5 md:px-10 w-full">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="inline-flex items-center gap-3 rounded-full border border-gp-emerald/30 bg-gp-emerald/10 px-5 py-2"
        >
          <HardHat className="h-4 w-4 text-gp-emerald" />
          <span className="text-xs uppercase tracking-label text-gp-emerald">Page Under Construction</span>
        </motion.div>

        <h1 className="mt-8 font-display text-6xl md:text-8xl lg:text-[9rem] leading-[0.9]">
          {TITLE.map((w, i) => (
            <span key={i} className="block overflow-hidden">
              <motion.span
                className="inline-block"
                variants={maskLine}
                custom={i}
                initial="hidden"
                animate="show"
              >
                {i === 1 ? <span className="text-gradient-gp">{w}</span> : w}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          variants={fadeUp}
          custom={2}
          initial="hidden"
          animate="show"
          className="mt-8 max-w-xl text-lg text-white/60 leading-relaxed"
        >
          Our Clientele showcase is being crafted. We&apos;re gathering the homes, builders and projects that trust
          GREENPLAST windows and doors. Please check back soon.
        </motion.p>

        <motion.div
          variants={fadeUp}
          custom={3}
          initial="hidden"
          animate="show"
          className="mt-10 flex flex-col sm:flex-row sm:items-center gap-5"
        >
          <Link
            to="/products"
            data-testid="clientele-products-button"
            className="group inline-flex items-center gap-3 rounded-full bg-gp-emerald px-8 py-4 text-sm font-semibold text-white hover:bg-gp-emeraldDeep transition-colors duration-300"
          >
            Explore Products
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
          <Link
            to="/contact"
            data-testid="clientele-contact-button"
            className="inline-flex items-center gap-3 rounded-full border border-white/25 px-8 py-4 text-sm font-semibold text-white hover:bg-white/10 transition-colors duration-300"
          >
            Get An Enquiry
          </Link>
        </motion.div>

        <motion.p
          variants={fadeUp}
          custom={4}
          initial="hidden"
          animate="show"
          className="mt-10 text-sm text-white/40"
        >
          For any queries, reach us at{" "}
          <a href={CONTACT.phoneHref} className="text-gp-emerald hover:text-white transition-colors">
            {CONTACT.phone}
          </a>{" "}
          ·{" "}
          <a href={CONTACT.emailHref} className="text-gp-emerald hover:text-white transition-colors">
            {CONTACT.email}
          </a>
        </motion.p>
      </div>
    </section>
  );
}
