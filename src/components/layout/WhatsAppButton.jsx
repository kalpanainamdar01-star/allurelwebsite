import { site } from "@/data/site";

export default function WhatsAppButton() {
  return (
    <a className="wa" href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
      Chat
    </a>
  );
}
