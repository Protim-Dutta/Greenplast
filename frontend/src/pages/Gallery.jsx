import { useEffect } from "react";
import { Instagram, ArrowUpRight } from "lucide-react";
import PageHero from "@/components/site/PageHero";
import { IMAGES, CONTACT } from "@/lib/content";

const HANDLE = "@_greenplast_";
const WIDGET_SRC = "https://lightwidget.com/widgets/96e13ab7ecc55c7ab35297658e4efab7.html";

export default function Gallery() {
  useEffect(() => {
    // Load LightWidget script once for iframe auto-resize
    const existing = document.querySelector('script[src*="lightwidget.com/widgets/lightwidget.js"]');
    if (existing) return;
    const s = document.createElement("script");
    s.src = "https://cdn.lightwidget.com/widgets/lightwidget.js";
    s.async = true;
    document.body.appendChild(s);
  }, []);

  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="Follow us on Instagram"
        subtitle="Our latest windows, doors and installations — pulled live from our Instagram feed. Tap any post to view it on Instagram."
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

      {/* Live LightWidget Instagram feed */}
      <section className="py-14 md:py-20 bg-gp-bone">
        <div className="mx-auto max-w-[1400px] px-5 md:px-10">
          <div className="rounded-3xl bg-white border border-gp-emerald/15 p-3 md:p-5">
            <iframe
              title="GREENPLAST Instagram feed"
              data-testid="instagram-feed"
              src={WIDGET_SRC}
              scrolling="no"
              className="lightwidget-widget"
              style={{ width: "100%", border: 0, overflow: "hidden", minHeight: "540px" }}
            />
          </div>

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
