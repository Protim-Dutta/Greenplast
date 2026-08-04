import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ArrowDown } from "lucide-react";
import { maskLine, fadeUp, staggerParent } from "@/lib/motion";
import { IMAGES, MANIFESTO, STATS, PRODUCTS, BENEFITS, ABOUT, CONTACT, CLIENTS } from "@/lib/content";
import Marquee from "@/components/site/Marquee";
import Reveal from "@/components/site/Reveal";
import EnquiryForm from "@/components/site/EnquiryForm";

const HERO_LINES = ["Brighter the", "Windows,", "Brighter the", "Homes."];

function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.08, 1.22]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section ref={ref} className="relative h-[100svh] min-h-[640px] overflow-hidden bg-gp-obsidian gp-grain">
      <motion.div style={{ y: imgY, scale: imgScale }} className="absolute inset-0 z-0">
        <img src={IMAGES.heroFacade} alt="Modern home with large windows" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-gp-obsidian via-gp-obsidian/70 to-gp-obsidian/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-gp-obsidian/70 to-transparent" />
      </motion.div>

      <motion.div
        style={{ y: textY, opacity: fade }}
        className="relative z-10 mx-auto flex h-full max-w-[1400px] flex-col justify-end px-5 md:px-10 pb-20 md:pb-24"
      >
        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="text-xs uppercase tracking-label text-gp-emerald mb-6"
        >
          {CONTACT.descriptor}
        </motion.p>

        <h1 className="font-display text-white text-[13vw] leading-[0.9] sm:text-7xl md:text-8xl lg:text-[7.5rem] lg:leading-[0.9]">
          {HERO_LINES.map((line, i) => (
            <span key={i} className="block overflow-hidden">
              <motion.span className="inline-block" variants={maskLine} custom={i} initial="hidden" animate="show">
                {i === 3 ? <span className="text-gradient-gp">{line}</span> : line}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.div
          variants={fadeUp}
          custom={5}
          initial="hidden"
          animate="show"
          className="mt-9 flex flex-col sm:flex-row sm:items-center gap-5"
        >
          <Link
            to="/contact"
            data-testid="hero-enquiry-button"
            className="group inline-flex items-center gap-3 rounded-full bg-gp-emerald px-8 py-4 text-sm font-semibold text-white hover:bg-gp-emeraldDeep transition-colors duration-300"
          >
            Get An Enquiry
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
          <Link
            to="/products"
            data-testid="hero-products-button"
            className="inline-flex items-center gap-3 rounded-full border border-white/25 px-8 py-4 text-sm font-semibold text-white hover:bg-white/10 transition-colors duration-300"
          >
            Explore Products
          </Link>
        </motion.div>
      </motion.div>

      <motion.div style={{ opacity: fade }} className="absolute bottom-8 right-6 z-10 hidden md:flex items-center gap-2 text-white/50 text-xs uppercase tracking-label">
        Scroll <ArrowDown className="h-4 w-4 animate-bounce" />
      </motion.div>
    </section>
  );
}

function Welcome() {
  return (
    <section className="relative bg-gp-bone py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10 grid lg:grid-cols-12 gap-12 lg:gap-20 items-start">
        <div className="lg:col-span-7">
          <Reveal>
            <p className="text-xs uppercase tracking-label text-gp-emerald mb-6">Welcome to GreenPlast India</p>
          </Reveal>
          <Reveal delay={1}>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl leading-[1.02] text-gp-ink">
              A wide range of <span className="text-gradient-gp">custom-made</span>, engineered uPVC windows &amp; doors.
            </h2>
          </Reveal>
          <Reveal delay={2}>
            <p className="mt-8 max-w-2xl text-lg text-gp-ink/60 leading-relaxed">
              GREENPLAST INDIA aspires to be a leading manufacturer and provider of solutions that specialise in design,
              installation and excellent service. In today&apos;s world a window must do more than let in light and air — it
              must keep out monsoon, dust, wind and noise, and help your home save energy.</p>
          </Reveal>
          <Reveal delay={3}>
            <p className="mt-5 max-w-2xl text-lg text-gp-ink/60 leading-relaxed">{ABOUT.kommerling}</p>
          </Reveal>
        </div>

        <div className="lg:col-span-5">
          <Reveal delay={2}>
            <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-gp-emerald/15 bg-gp-emerald/10">
              {STATS.map((s) => (
                <div key={s.label} className="bg-white p-6 sm:p-8">
                  <div className="font-display text-3xl sm:text-4xl lg:text-5xl leading-none tracking-tight text-gradient-gp">{s.value}</div>
                  <div className="mt-2 text-sm text-gp-ink/50">{s.label}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Manifesto() {
  return (
    <section className="relative bg-gp-obsidian text-gp-bone py-24 md:py-36 gp-grain overflow-hidden">
      <div className="relative z-10 mx-auto max-w-[1400px] px-5 md:px-10">
        <Reveal>
          <p className="text-xs uppercase tracking-label text-gp-emerald mb-6">Why uPVC · The Manifesto</p>
        </Reveal>
        <Reveal delay={1}>
          <h2 className="font-display text-4xl md:text-6xl leading-[1.02] max-w-4xl">
            Windows engineered to make homes brighter, quieter and greener.
          </h2>
        </Reveal>

        <div className="mt-16 md:mt-24 grid gap-px bg-white/10 rounded-3xl overflow-hidden md:grid-cols-2">
          {MANIFESTO.map((m, i) => (
            <Reveal key={m.no} delay={i} className="bg-gp-obsidian">
              <div className="p-8 md:p-12 h-full">
                <div className="flex items-baseline gap-5">
                  <span className="font-display text-6xl md:text-7xl text-white/10">{m.no}</span>
                  <h3 className="font-display text-2xl md:text-3xl text-white">{m.title}</h3>
                </div>
                <p className="mt-5 text-white/55 leading-relaxed text-[15px]">{m.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Products() {
  return (
    <section className="bg-gp-bone py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <Reveal>
              <p className="text-xs uppercase tracking-label text-gp-emerald mb-5">Our Products</p>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="font-display text-4xl md:text-6xl leading-[1.02] text-gp-ink max-w-2xl">
                Systems for every opening in your home.
              </h2>
            </Reveal>
          </div>
          <Reveal delay={2}>
            <Link
              to="/products"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-gp-emerald"
            >
              View all products
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>

        <motion.div
          variants={staggerParent}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="grid gap-5 lg:grid-cols-12"
        >
          {PRODUCTS.map((p) => (
            <motion.div key={p.slug} variants={fadeUp} className={`col-span-1 ${p.span}`}>
              <Link
                to={`/products#${p.slug}`}
                data-testid={`product-card-${p.slug}`}
                className="group relative block h-[360px] md:h-[440px] overflow-hidden rounded-3xl"
              >
                <img
                  src={p.image}
                  alt={p.name}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gp-obsidian/85 via-gp-obsidian/25 to-transparent transition-opacity duration-500 group-hover:from-gp-obsidian/90" />
                <div className="relative z-10 flex h-full flex-col justify-end p-8">
                  <span className="text-xs uppercase tracking-label text-gp-emerald mb-3">{p.tag}</span>
                  <h3 className="font-display text-3xl md:text-4xl text-white">{p.name}</h3>
                  <p className="mt-3 max-w-md text-sm text-white/70">{p.short}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-white">
                    Discover
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function Benefits() {
  return (
    <section className="bg-white py-24 md:py-32 border-y border-gp-emerald/10">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <Reveal>
          <p className="text-xs uppercase tracking-label text-gp-emerald mb-6">Built-in advantages</p>
        </Reveal>
        <Reveal delay={1}>
          <h2 className="font-display text-4xl md:text-5xl text-gp-ink max-w-3xl leading-[1.05]">
            Six reasons GREENPLAST outperforms wood and aluminium.
          </h2>
        </Reveal>
        <div className="mt-16 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {BENEFITS.map((b, i) => (
            <Reveal key={b.title} delay={i % 3}>
              <div className="border-t border-gp-ink/10 pt-6">
                <div className="font-display text-5xl text-gp-emerald/20">{String(i + 1).padStart(2, "0")}</div>
                <h3 className="mt-4 font-display text-2xl text-gp-ink">{b.title}</h3>
                <p className="mt-2 text-gp-ink/55">{b.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function EnquiryCTA() {
  return (
    <section id="enquiry" className="relative bg-gp-forest text-gp-bone py-24 md:py-32 gp-grain overflow-hidden">
      <div className="relative z-10 mx-auto max-w-[1400px] px-5 md:px-10 grid lg:grid-cols-12 gap-14">
        <div className="lg:col-span-5">
          <Reveal>
            <p className="text-xs uppercase tracking-label text-gp-emerald mb-6">Get An Enquiry</p>
          </Reveal>
          <Reveal delay={1}>
            <h2 className="font-display text-4xl md:text-5xl leading-[1.03]">
              Let&apos;s make your windows brighter.
            </h2>
          </Reveal>
          <Reveal delay={2}>
            <p className="mt-6 max-w-md text-white/65 leading-relaxed">
              Share a few details and our specialists will help you choose the right system, glass and finish — with a
              free site survey and quote.
            </p>
          </Reveal>
          <Reveal delay={3}>
            <div className="mt-8 space-y-2 text-white/80">
              <a href={CONTACT.phoneHref} className="block hover:text-white transition-colors">{CONTACT.phone}</a>
              <a href={CONTACT.emailHref} className="block hover:text-white transition-colors">{CONTACT.email}</a>
            </div>
          </Reveal>
        </div>
        <div className="lg:col-span-7">
          <Reveal delay={2}>
            <div className="rounded-3xl bg-white/5 border border-white/10 p-8 md:p-10 backdrop-blur-sm">
              <EnquiryForm dark />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function ClientStrip() {
  const row = [...CLIENTS, ...CLIENTS];
  return (
    <section className="bg-gp-bone py-16 md:py-20 border-t border-gp-emerald/10">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <Reveal>
          <p className="text-center text-xs uppercase tracking-label text-gp-emerald mb-10">
            Trusted by leading brands &amp; institutions
          </p>
        </Reveal>
      </div>
      <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div className="flex w-max animate-marquee">
          {row.map((c, i) => (
            <div
              key={i}
              data-testid={`home-client-${i}`}
              className="mx-3 flex items-center gap-3 rounded-2xl border border-gp-emerald/15 bg-white px-6 py-4 shadow-sm"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-tr from-gp-steel to-gp-emerald text-white text-xs font-display">
                {c.name.replace(/[^A-Za-z]/g, "").slice(0, 2).toUpperCase()}
              </span>
              <span className="whitespace-nowrap font-display text-lg text-gp-ink">{c.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <Welcome />
      <ClientStrip />
      <Manifesto />
      <Products />
      <Benefits />
      <EnquiryCTA />
    </>
  );
}
