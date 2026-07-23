import { Instagram, ArrowUpRight } from "lucide-react";
import PageHero from "@/components/site/PageHero";
import { IMAGES, CONTACT } from "@/lib/content";

const HANDLE = "@_greenplast_";

export default function Gallery() {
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

      {/* Live SnapWidget Instagram feed */}
      <section className="py-14 md:py-20 bg-gp-bone">
        <div className="mx-auto max-w-[1400px] px-5 md:px-10">
          <div className="flex justify-center rounded-3xl bg-white border border-gp-emerald/15 p-4 md:p-8">
            <iframe
              title="Posts from Instagram"
              data-testid="instagram-feed"
              src="https://snapwidget.com/embed/1127583"
              className="snapwidget-widget"
              frameBorder="0"
              scrolling="no"
              style={{ border: "none", overflow: "hidden", width: "100%", maxWidth: "740px", height: "555px" }}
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
