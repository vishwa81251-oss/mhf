import { MessageCircle } from 'lucide-react';
import { COMPANY, getWhatsAppUrl } from '../data/company';

export function FloatingWhatsApp() {
  return (
    <a
      href={getWhatsAppUrl(`Hello ${COMPANY.name}, I would like to enquire about your Ikkat products.`)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Us on WhatsApp"
      className="whatsapp-float group fixed right-5 bottom-5 z-40 flex items-center gap-2.5 sm:right-6 sm:bottom-6"
    >
      <span className="pointer-events-none hidden rounded-full bg-burgundy px-3.5 py-1.5 font-sans text-xs font-medium text-ivory opacity-0 shadow-md transition-all duration-300 group-hover:opacity-100 sm:inline-block">
        Chat with Us
      </span>
      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform duration-300 group-hover:scale-110 group-hover:bg-[#1FB859]">
        <MessageCircle className="h-7 w-7 fill-current" aria-hidden="true" />
      </span>
    </a>
  );
}
