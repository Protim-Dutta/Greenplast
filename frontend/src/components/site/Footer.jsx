import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Facebook, Instagram } from "lucide-react";
import { CONTACT, NAV, PRODUCTS } from "@/lib/content";
import Logo from "@/components/site/Logo";

export default function Footer() {
  return (
    <footer data-testid="site-footer" className="relative bg-gp-obsidian text-gp-bone gp-grain overflow-hidden">
      <div className="relative z-10 mx-auto max-w-[1400px] px-5 md:px-10 py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo className="h-10" />
            <p className="mt-6 max-w-sm font-editorial text-2xl italic leading-snug text-white/85">
              {CONTACT.tagline}
            </p>
            <p className="mt-4 text-sm text-white/50 max-w-sm">
              {CONTACT.descriptor} — engineered with German KÖMMERLING technology for the Indian home.
            </p>
            <div className="mt-6 flex gap-3">
              {[
                { Icon: Facebook, href: CONTACT.facebook, label: "Facebook" },
                { Icon: Instagram, href: CONTACT.instagram, label: "Instagram" },
              ].map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid={`footer-social-${label.toLowerCase()}`}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/70 hover:border-gp-emerald hover:text-gp-emerald transition-colors duration-300"
                  aria-label={label}
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-xs uppercase tracking-label text-gp-emerald mb-5">Explore</h4>
            <ul className="space-y-3">
              {NAV.map((n) => (
                <li key={n.label}>
                  <Link to={n.to} className="text-sm text-white/60 hover:text-white transition-colors duration-300">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-xs uppercase tracking-label text-gp-emerald mb-5">Products</h4>
            <ul className="space-y-3">
              {PRODUCTS.map((p) => (
                <li key={p.slug}>
                  <Link
                    to={`/products#${p.slug}`}
                    className="text-sm text-white/60 hover:text-white transition-colors duration-300"
                  >
                    {p.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h4 className="text-xs uppercase tracking-label text-gp-emerald mb-5">Get in touch</h4>
            <ul className="space-y-4 text-sm">
              <li>
                <a href={CONTACT.phoneHref} className="flex items-start gap-3 text-white/70 hover:text-white transition-colors">
                  <Phone className="h-4 w-4 mt-0.5 text-gp-emerald" /> {CONTACT.phone}
                </a>
              </li>
              <li>
                <a href={CONTACT.emailHref} className="flex items-start gap-3 text-white/70 hover:text-white transition-colors">
                  <Mail className="h-4 w-4 mt-0.5 text-gp-emerald" /> {CONTACT.email}
                </a>
              </li>
              <li className="flex items-start gap-3 text-white/70">
                <MapPin className="h-4 w-4 mt-0.5 text-gp-emerald shrink-0" />
                <span>{CONTACT.addressLines.join(", ")}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col md:flex-row items-center justify-between gap-4 border-t border-white/10 pt-8">
          <p className="text-xs text-white/40">
            © {new Date().getFullYear()} GREENPLAST INDIA · A JB Group venture. All rights reserved.
          </p>
          <p className="text-xs text-white/40">Made in India · Powered by KÖMMERLING</p>
        </div>
      </div>
    </footer>
  );
}
