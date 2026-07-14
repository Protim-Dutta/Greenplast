import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, ChevronDown, Phone, X } from "lucide-react";
import { NAV, LOGO_URL, CONTACT } from "@/lib/content";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      data-testid="site-navbar"
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-500 ${
        scrolled
          ? "bg-white/80 backdrop-blur-xl border-b border-gp-emerald/10 shadow-[0_8px_30px_rgba(0,0,0,0.05)]"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-[1400px] px-5 md:px-10 flex items-center justify-between h-[76px]">
        <Link to="/" data-testid="nav-logo" className="flex items-center gap-3 shrink-0">
          <img src={LOGO_URL} alt="GREENPLAST INDIA" className="h-10 md:h-12 w-auto" />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {NAV.map((item) => (
            <div key={item.label} className="relative group">
              <Link
                to={item.to}
                data-testid={`nav-link-${item.label.toLowerCase().replace(/\s+/g, "-")}`}
                className={`flex items-center gap-1 px-4 py-2 text-[13px] font-semibold tracking-wide transition-colors duration-300 ${
                  pathname === item.to ? "text-gp-emerald" : "text-gp-ink hover:text-gp-emerald"
                }`}
              >
                {item.label}
                {item.children && <ChevronDown className="h-3.5 w-3.5 opacity-60" />}
              </Link>
              {item.children && (
                <div className="absolute left-0 top-full pt-2 opacity-0 translate-y-2 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto transition-all duration-300">
                  <div className="min-w-[230px] rounded-2xl bg-white shadow-[0_20px_50px_rgba(0,0,0,0.12)] border border-gp-emerald/10 p-2">
                    {item.children.map((c) => (
                      <Link
                        key={c.label}
                        to={c.to}
                        data-testid={`nav-sub-${c.label.toLowerCase().replace(/[^a-z]+/g, "-")}`}
                        className="block rounded-xl px-4 py-2.5 text-sm text-gp-ink/80 hover:bg-gp-emerald/8 hover:text-gp-emerald transition-colors duration-200"
                      >
                        {c.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={CONTACT.phoneHref}
            data-testid="nav-phone"
            className="hidden md:flex items-center gap-2 text-sm font-semibold text-gp-steel hover:text-gp-emerald transition-colors duration-300"
          >
            <Phone className="h-4 w-4" />
            {CONTACT.phone}
          </a>
          <Link
            to="/contact"
            data-testid="nav-enquiry-button"
            className="hidden sm:inline-flex items-center rounded-full bg-gp-emerald px-5 py-2.5 text-sm font-semibold text-white hover:bg-gp-forest transition-colors duration-300"
          >
            Get An Enquiry
          </Link>

          {/* Mobile menu */}
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <button
                data-testid="mobile-menu-button"
                className="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-full border border-gp-emerald/20 bg-white/70 text-gp-ink"
                aria-label="Open menu"
              >
                <Menu className="h-5 w-5" />
              </button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[85%] max-w-sm overflow-y-auto p-0">
              <div className="flex items-center justify-between px-6 py-5 border-b border-gp-emerald/10">
                <img src={LOGO_URL} alt="GREENPLAST INDIA" className="h-9 w-auto" />
                <button data-testid="mobile-menu-close" onClick={() => setOpen(false)} aria-label="Close">
                  <X className="h-5 w-5" />
                </button>
              </div>
              <nav className="px-4 py-4">
                {NAV.map((item) => (
                  <div key={item.label} className="py-1">
                    <Link
                      to={item.to}
                      onClick={() => setOpen(false)}
                      data-testid={`mobile-nav-${item.label.toLowerCase().replace(/\s+/g, "-")}`}
                      className="block px-3 py-2.5 text-base font-semibold text-gp-ink"
                    >
                      {item.label}
                    </Link>
                    {item.children && (
                      <div className="pl-4 border-l border-gp-emerald/15 ml-3">
                        {item.children.map((c) => (
                          <Link
                            key={c.label}
                            to={c.to}
                            onClick={() => setOpen(false)}
                            className="block px-3 py-2 text-sm text-gp-ink/70 hover:text-gp-emerald transition-colors"
                          >
                            {c.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
                <Link
                  to="/contact"
                  onClick={() => setOpen(false)}
                  className="mt-4 inline-flex w-full items-center justify-center rounded-full bg-gp-emerald px-5 py-3 text-sm font-semibold text-white"
                >
                  Get An Enquiry
                </Link>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
