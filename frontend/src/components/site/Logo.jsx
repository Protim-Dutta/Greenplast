import { LOGO_URL } from "@/lib/content";

// Logo is pre-trimmed (no whitespace) and served locally from /public.
// It keeps a white background, so we always render it on a white chip
// to stay legible on both dark and light navbars.
export default function Logo({ className = "h-11", chip = true }) {
  return (
    <span
      className={`inline-flex items-center ${chip ? "rounded-lg bg-white px-2.5 py-1.5 shadow-sm" : ""}`}
    >
      <img
        src={LOGO_URL}
        alt="GREENPLAST INDIA"
        className={`${className} w-auto object-contain`}
      />
    </span>
  );
}
