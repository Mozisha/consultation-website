import { MessageCircle } from "lucide-react";
import { whatsappLink, defaultWhatsappMessage } from "@/lib/site";

export function WhatsAppFloat() {
  return (
    <a
      href={whatsappLink(defaultWhatsappMessage)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Seven Oceans Solutions on WhatsApp"
      className="group fixed right-5 bottom-5 z-40 flex items-center gap-3 rounded-full bg-emerald-deep py-3 pr-3 pl-3 text-white shadow-[0_18px_40px_-12px_rgba(7,27,34,0.6)] ring-1 ring-gold/40 transition-all duration-500 ease-premium hover:bg-emerald-800 hover:pl-5 sm:right-7 sm:bottom-7"
    >
      <span className="hidden max-w-0 overflow-hidden text-[0.78rem] font-semibold tracking-wide whitespace-nowrap opacity-0 transition-all duration-500 ease-premium group-hover:max-w-40 group-hover:opacity-100 sm:inline">
        Chat on WhatsApp
      </span>
      <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-gold text-navy">
        <MessageCircle className="h-5 w-5" aria-hidden />      </span>
    </a>
  );
}
