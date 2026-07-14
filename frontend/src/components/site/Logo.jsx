import { LOGO_URL } from "@/lib/content";

// The source logo is a tall portrait canvas with large whitespace margins.
// object-cover on a wide, short window crops to the centered wordmark band.
export default function Logo({ className = "h-12 w-[184px]", chip = false }) {
  return (
    <span
      className={`relative block overflow-hidden ${chip ? "rounded-xl bg-white px-1" : ""} ${className}`}
    >
      <img
        src={LOGO_URL}
        alt="GREENPLAST INDIA"
        className="h-full w-full object-cover object-center"
      />
    </span>
  );
}
