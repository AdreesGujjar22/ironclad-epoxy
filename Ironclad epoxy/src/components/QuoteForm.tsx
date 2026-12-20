import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { services, site } from "@/lib/site";
import { EmailNotConfiguredError, sendInquiry } from "@/lib/emailjs";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";

export function QuoteForm({
  heading = "Get a free quote",
  formName = "Free Quote Form",
  intro,
  withMessage = false,
}: {
  heading?: string;
  formName?: string;
  intro?: string;
  withMessage?: boolean;
}) {
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending) return;
    const form = e.currentTarget;
    const data = new FormData(form);
    // Honeypot: real visitors never fill this hidden field.
    if (String(data.get("website") ?? "").trim()) {
      setSent(true);
      return;
    }
    const get = (key: string) => String(data.get(key) ?? "").trim();
    const serviceValue = get("service");
    const serviceTitle = services.find((s) => s.slug === serviceValue)?.title ?? (serviceValue === "other" ? "Something else" : "");

    setSending(true);
    try {
      await sendInquiry(
        formName,
        [
          { label: "Name", value: get("name") },
          { label: "Phone", value: get("phone") },
          { label: "Email", value: get("email") },
          { label: "Service type", value: serviceTitle },
          ...(withMessage ? [{ label: "Project details", value: get("message") }] : []),
          { label: "Page", value: typeof window !== "undefined" ? window.location.href : "" },
        ],
        get("email"),
      );
      toast.success("Thanks! Your request was sent.", {
        description: "We usually reply within one business day.",
      });
      form.reset();
      setSent(true);
    } catch (error) {
      console.error("Inquiry email failed:", error);
      toast.error(
        error instanceof EmailNotConfiguredError
          ? "The form is not set up yet. Please call us instead."
          : "Sorry, your request could not be sent.",
        { description: `Please try again, or call us at ${site.phone}.` },
      );
    } finally {
      setSending(false);
    }
  }

  const field =
    "w-full rounded-[3px] border-0 bg-surface px-5 py-4 text-base text-steel placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-amber transition-shadow";
  const label = "block text-sm font-bold text-steel";

  return (
    <div className="plate p-6 text-steel sm:p-10">
      <h2 className="text-3xl text-steel sm:text-4xl">{heading}</h2>
      {intro && <p className="mt-2 text-muted-foreground">{intro}</p>}
      {sent ? (
        <div role="status" className="mt-5 border-l-4 border-amber bg-surface p-4">
          <p className="font-bold text-steel">Thanks, your request was sent.</p>
          <p className="mt-1 text-sm text-muted-foreground">We usually reply within one business day.</p>
        </div>
      ) : (
        <form className="relative mt-6 grid gap-x-4 gap-y-4 sm:grid-cols-2" onSubmit={onSubmit}>
          <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
            <label htmlFor="qf-website">Leave this field empty</label>
            <input id="qf-website" name="website" tabIndex={-1} autoComplete="off" />
          </div>
          <div>
            <label className={label} htmlFor="qf-name">Name</label>
            <input id="qf-name" name="name" required autoComplete="name" placeholder="Your name" className={`mt-1.5 ${field}`} />
          </div>
          <div>
            <label className={label} htmlFor="qf-phone">Phone</label>
            <input id="qf-phone" name="phone" type="tel" required autoComplete="tel" placeholder="(604) 555-0123" className={`mt-1.5 ${field}`} />
          </div>
          <div>
            <label className={label} htmlFor="qf-email">Email</label>
            <input id="qf-email" name="email" type="email" required autoComplete="email" placeholder="you@email.com" className={`mt-1.5 ${field}`} />
          </div>
          <div>
            <label className={label} htmlFor="qf-service">What needs a new floor?</label>
            <div className="relative mt-1.5">
              <select id="qf-service" name="service" className={`appearance-none pr-10 ${field}`} defaultValue="">
                <option value="" disabled>Choose a service</option>
                {services.map((s) => (
                  <option key={s.slug} value={s.slug}>{s.title}</option>
                ))}
                <option value="other">Something else</option>
              </select>
              <ChevronDown className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-steel" aria-hidden="true" />
            </div>
          </div>
          {withMessage && (
            <div className="sm:col-span-2">
              <label className={label} htmlFor="qf-message">Project details</label>
              <textarea id="qf-message" name="message" rows={4} placeholder="Size of the floor, what it is used for, any cracks or stains" className={`mt-1.5 ${field}`} />
            </div>
          )}
          <p className="text-xs leading-relaxed text-muted-foreground sm:col-span-2">
            By sending this form you agree that {site.name} may contact you by phone, text or email about your request.
            Consent is not a condition of purchase.
          </p>
          <Button
            type="submit"
            disabled={sending}
            aria-busy={sending}
            className="chamfer h-auto w-fit rounded-full bg-steel px-9 py-4 text-base text-white hover:bg-primary sm:col-span-2"
          >
            {sending ? "Sending..." : "Send my request"}
          </Button>
        </form>
      )}
    </div>
  );
}
