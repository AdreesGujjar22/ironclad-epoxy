import { useState } from "react";
import { Mail, MessageCircle, Phone, X } from "lucide-react";
import { site } from "../lib/site";

const actionClass =
  "flex size-[52px] items-center justify-center rounded-full text-white shadow-[0_6px_18px_rgba(20,20,20,0.3)] transition duration-200 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white";

export function FloatingContactMenu() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-5 right-5 z-[110] flex flex-col items-center gap-3 sm:bottom-7 sm:right-7">
      <div
        aria-hidden={!open}
        className={`flex flex-col items-center gap-3 transition duration-300 ${open ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"}`}
      >
        <a
          href={site.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with us on WhatsApp"
          tabIndex={open ? 0 : -1}
          className={`${actionClass} bg-[#25D366]`}
          style={{ transitionDelay: open ? "180ms" : "0ms" }}
        >
          <svg aria-hidden="true" viewBox="0 0 32 32" className="size-8 fill-current">
            <path d="M16.04 3.2A12.7 12.7 0 0 0 5.16 22.45L3.4 28.8l6.5-1.7a12.75 12.75 0 1 0 6.14-23.9Zm0 23.2c-1.87 0-3.7-.5-5.28-1.44l-.38-.23-3.86 1.01 1.03-3.76-.25-.39a10.47 10.47 0 1 1 8.74 4.81Zm5.75-7.85c-.32-.16-1.89-.93-2.18-1.03-.29-.1-.5-.16-.72.16-.21.32-.82 1.03-1 1.24-.18.22-.37.24-.69.08-.32-.16-1.36-.5-2.6-1.58-.96-.85-1.6-1.9-1.79-2.22-.18-.32-.02-.49.14-.65.15-.14.32-.37.48-.55.16-.19.21-.32.32-.54.1-.22.05-.4-.03-.56-.08-.16-.72-1.73-.98-2.37-.26-.62-.52-.54-.72-.55h-.61c-.22 0-.56.08-.85.4-.29.32-1.11 1.08-1.11 2.65s1.14 3.07 1.3 3.29c.16.21 2.24 3.42 5.43 4.8.76.33 1.35.52 1.81.67.76.24 1.45.21 2 .13.61-.1 1.89-.77 2.16-1.52.27-.76.27-1.4.19-1.53-.08-.14-.29-.22-.61-.38Z" />
          </svg>
        </a>
        <a
          href={`mailto:${site.email}`}
          aria-label="Email us"
          tabIndex={open ? 0 : -1}
          className={`${actionClass} bg-steel-2`}
          style={{ transitionDelay: open ? "120ms" : "0ms" }}
        >
          <Mail aria-hidden="true" className="size-7" strokeWidth={1.8} />
        </a>
        <a
          href={site.phoneHref}
          aria-label={`Call us at ${site.phone}`}
          tabIndex={open ? 0 : -1}
          className={`${actionClass} bg-steel`}
          style={{ transitionDelay: open ? "60ms" : "0ms" }}
        >
          <Phone aria-hidden="true" className="size-7 fill-current" strokeWidth={1.8} />
        </a>
      </div>
      <button
        type="button"
        aria-label={open ? "Close contact options" : "Open contact options"}
        aria-expanded={open}
        onClick={() => setOpen((current) => !current)}
        className={`${actionClass} bg-amber !text-steel`}
      >
        {open ? (
          <X aria-hidden="true" className="size-7" strokeWidth={2.2} />
        ) : (
          <MessageCircle aria-hidden="true" className="size-7" strokeWidth={1.8} />
        )}
      </button>
    </div>
  );
}
