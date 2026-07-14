import { Phone, Mail, MapPin, Clock } from "lucide-react";
import PageHero from "@/components/site/PageHero";
import Reveal from "@/components/site/Reveal";
import EnquiryForm from "@/components/site/EnquiryForm";
import { CONTACT, IMAGES } from "@/lib/content";

const CARDS = [
  { icon: Phone, label: "Call us", value: CONTACT.phone, href: CONTACT.phoneHref },
  { icon: Mail, label: "Email us", value: CONTACT.email, href: CONTACT.emailHref },
  { icon: MapPin, label: "Visit us", value: "Hardoi Road, Sitapur — 261001" },
  { icon: Clock, label: "Hours", value: "Mon – Sat · 10am – 7pm" },
];

export default function Contact() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's talk windows"
        subtitle="Reach out for a free site survey, a quote, or answers to any question about uPVC windows and doors."
        image={IMAGES.interior2}
      />

      <section className="py-16 md:py-20 bg-gp-bone">
        <div className="mx-auto max-w-[1400px] px-5 md:px-10">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CARDS.map((c, i) => {
              const Icon = c.icon;
              const inner = (
                <div className="rounded-3xl border border-gp-emerald/15 bg-white p-7 h-full transition-colors duration-300 hover:border-gp-emerald">
                  <Icon className="h-7 w-7 text-gp-emerald" />
                  <p className="mt-5 text-xs uppercase tracking-label text-gp-ink/40">{c.label}</p>
                  <p className="mt-1 font-semibold text-gp-ink">{c.value}</p>
                </div>
              );
              return (
                <Reveal key={c.label} delay={i}>
                  {c.href ? <a href={c.href} data-testid={`contact-card-${i}`}>{inner}</a> : <div data-testid={`contact-card-${i}`}>{inner}</div>}
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="pb-24 md:pb-32 bg-gp-bone">
        <div className="mx-auto max-w-[1400px] px-5 md:px-10 grid lg:grid-cols-12 gap-14 items-start">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="text-xs uppercase tracking-label text-gp-emerald mb-5">Get An Enquiry</p>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="font-display text-4xl md:text-5xl leading-[1.03] text-gp-ink">
                Tell us about your project.
              </h2>
            </Reveal>
            <Reveal delay={2}>
              <address className="not-italic mt-8 text-gp-ink/60 leading-relaxed">
                {CONTACT.addressLines.map((l, i) => (
                  <span key={i} className="block">{l}</span>
                ))}
              </address>
            </Reveal>
          </div>
          <div className="lg:col-span-7">
            <Reveal delay={2}>
              <div className="rounded-3xl border border-gp-emerald/15 bg-white p-8 md:p-10">
                <EnquiryForm />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <iframe
          title="GREENPLAST INDIA location"
          data-testid="contact-map"
          src="https://www.google.com/maps?q=Hardoi%20Road%2C%20Sitapur%2C%20Uttar%20Pradesh%20261001&output=embed"
          className="w-full h-[380px] border-0 grayscale-[0.2]"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </section>
    </>
  );
}
