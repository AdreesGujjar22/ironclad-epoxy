import emailjs from "@emailjs/browser";
import { SITE_URL, site } from "@/lib/site";

export type InquiryField = { label: string; value: string };

type EmailJsConfig = { publicKey: string; serviceId: string; templateId: string };

function readConfig(): EmailJsConfig | null {
  const publicKey = import.meta.env["VITE_EMAILJS_PUBLIC_KEY"];
  const serviceId = import.meta.env["VITE_EMAILJS_SERVICE_ID"];
  const templateId = import.meta.env["VITE_EMAILJS_TEMPLATE_ID"];
  if (!publicKey || !serviceId || !templateId) return null;
  return { publicKey, serviceId, templateId };
}

export class EmailNotConfiguredError extends Error {
  constructor() {
    super("EmailJS is not configured. Set VITE_EMAILJS_PUBLIC_KEY, VITE_EMAILJS_SERVICE_ID and VITE_EMAILJS_TEMPLATE_ID.");
    this.name = "EmailNotConfiguredError";
  }
}

/**
 * Sends one inquiry through EmailJS using the "New Inquiry – {{website_name}} – {{form_name}}" template.
 * Template variables: website_name, website_domain, website_logo, form_name, fields[{label,value}], submitted_at, reply_to.
 */
export async function sendInquiry(formName: string, fields: InquiryField[], replyTo?: string) {
  const config = readConfig();
  if (!config) throw new EmailNotConfiguredError();

  const domain = import.meta.env["VITE_WEBSITE_DOMAIN"] || new URL(SITE_URL).host;
  const params = {
    website_name: import.meta.env["VITE_WEBSITE_NAME"] || site.name,
    website_domain: domain,
    website_logo: import.meta.env["VITE_WEBSITE_LOGO"] || `${SITE_URL}/ironclad-logo.png`,
    form_name: formName,
    submitted_at: new Date().toLocaleString("en-CA", {
      timeZone: "America/Vancouver",
      dateStyle: "full",
      timeStyle: "short",
    }),
    reply_to: replyTo ?? "",
    fields: fields.map((f) => ({ label: f.label, value: f.value.trim() || "Not provided" })),
  };

  return emailjs.send(config.serviceId, config.templateId, params, { publicKey: config.publicKey });
}
