import { useState } from "react";
import { toast } from "sonner";
import { ArrowRight, Loader2 } from "lucide-react";
import { submitEnquiry } from "@/lib/api";

const FIELDS = [
  { name: "name", label: "Name", type: "text", placeholder: "Your full name" },
  { name: "email", label: "Email", type: "email", placeholder: "you@email.com" },
  { name: "phone", label: "Phone", type: "tel", placeholder: "+91 00000 00000" },
  { name: "city", label: "City", type: "text", placeholder: "Your city" },
];

const EMPTY = { name: "", email: "", phone: "", city: "", message: "", product: "" };

export default function EnquiryForm({ dark = false, product = "" }) {
  const [form, setForm] = useState({ ...EMPTY, product });
  const [loading, setLoading] = useState(false);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.phone || !form.message) {
      toast.error("Please fill in your name, email, phone and enquiry.");
      return;
    }
    setLoading(true);
    try {
      await submitEnquiry(form);
      toast.success("Thank you! Our team will get back to you shortly.");
      setForm({ ...EMPTY, product });
    } catch (err) {
      toast.error("Something went wrong. Please try again or call us.");
    } finally {
      setLoading(false);
    }
  };

  const labelCls = dark ? "text-white/50" : "text-gp-ink/45";
  const inputCls = dark
    ? "border-white/15 text-white placeholder:text-white/25 focus:border-gp-emerald"
    : "border-gp-ink/15 text-gp-ink placeholder:text-gp-ink/30 focus:border-gp-emerald";

  return (
    <form onSubmit={onSubmit} data-testid="enquiry-form" className="w-full">
      <div className="grid sm:grid-cols-2 gap-x-8 gap-y-7">
        {FIELDS.map((f) => (
          <div key={f.name} className="flex flex-col">
            <label className={`text-xs uppercase tracking-label mb-2 ${labelCls}`}>{f.label}</label>
            <input
              type={f.type}
              value={form[f.name]}
              onChange={set(f.name)}
              placeholder={f.placeholder}
              data-testid={`enquiry-${f.name}`}
              className={`bg-transparent border-b pb-2 text-base outline-none transition-colors duration-300 ${inputCls}`}
            />
          </div>
        ))}
      </div>

      <div className="mt-7 flex flex-col">
        <label className={`text-xs uppercase tracking-label mb-2 ${labelCls}`}>Enquiry</label>
        <textarea
          rows={3}
          value={form.message}
          onChange={set("message")}
          placeholder="Tell us about your project — rooms, sizes, or the product you're interested in."
          data-testid="enquiry-message"
          className={`bg-transparent border-b pb-2 text-base outline-none resize-none transition-colors duration-300 ${inputCls}`}
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        data-testid="enquiry-submit"
        className="group mt-9 inline-flex items-center gap-3 rounded-full bg-gp-emerald px-8 py-3.5 text-sm font-semibold text-white hover:bg-gp-forest transition-colors duration-300 disabled:opacity-60"
      >
        {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
        {loading ? "Sending…" : "Send Enquiry"}
        {!loading && (
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        )}
      </button>
    </form>
  );
}
