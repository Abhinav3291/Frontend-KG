import { Instagram, MessageCircle } from 'lucide-react';
import { contact } from '../lib/content';

export default function FloatingSocial() {
  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col gap-2.5 sm:bottom-5 sm:right-5 sm:gap-3">
      <a
        href={contact.instagram}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Instagram"
        className="rounded-full bg-ink p-3.5 text-white shadow-xl transition-transform hover:scale-105 sm:p-4"
      >
        <Instagram className="h-5 w-5" />
      </a>
      <a
        href={contact.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp"
        className="rounded-full bg-brand p-3.5 text-white shadow-xl transition-transform hover:scale-105 sm:p-4"
      >
        <MessageCircle className="h-5 w-5" />
      </a>
    </div>
  );
}
