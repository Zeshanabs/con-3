import Icon from './Icon';
import { waLink } from '../lib/whatsapp';

export default function WhatsAppFloat() {
  return (
    <a
      href={waLink("Hello Kharal's Ventures, I'd like to discuss a project.")}
      target="_blank"
      rel="noopener noreferrer"
      className="wa-float group fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl shadow-black/30 transition-transform hover:scale-105"
      aria-label="Chat with us on WhatsApp"
    >
      <span className="absolute inset-0 animate-pulsering rounded-full bg-[#25D366] motion-reduce:hidden" aria-hidden="true" />
      <Icon name="whatsapp" className="relative h-7 w-7" />
    </a>
  );
}
