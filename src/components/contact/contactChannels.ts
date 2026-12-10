import { Globe, Mail, MapPin, MessageCircle, Phone, type LucideIcon } from "lucide-react";
import type { Profile } from "../../types/content";

export type Channel = { key: string; icon: LucideIcon; label: string; value: string; hint: string; href: string; external?: boolean };

/** The direct ways to reach Dr. Marudhamani, built from the contact details in src/data/profile.ts. */
export function contactChannels(p: Profile): Channel[] {
  const c = p.contact;
  const list: Channel[] = [
    { key: "phone", icon: Phone, label: "Call", value: c.phoneDisplay, hint: "Tap to call", href: `tel:${c.phoneE164}` },
    { key: "whatsapp", icon: MessageCircle, label: "WhatsApp", value: c.phoneDisplay, hint: "Send a message", href: `https://wa.me/${c.whatsappE164}`, external: true },
    { key: "email", icon: Mail, label: "Email", value: c.email, hint: "Write an email", href: `mailto:${c.email}` },
    { key: "location", icon: MapPin, label: "Practice", value: `${c.city}, ${c.state}`, hint: c.mapsUrl ? "Open in Google Maps" : c.affiliation.name, href: c.mapsUrl ?? c.affiliation.url ?? "/contact", external: !!(c.mapsUrl || c.affiliation.url) },
  ];
  if (c.affiliation.url) list.push({ key: "web", icon: Globe, label: "Clinic website", value: c.affiliation.url.replace(/^https?:\/\/(www\.)?/, ""), hint: c.affiliation.name, href: c.affiliation.url, external: true });
  return list;
}

/** Renders a value so long emails break after "@" instead of mid-word. */
export const breakable = (v: string) => {
  const at = v.indexOf("@");
  return at > 0 ? [v.slice(0, at + 1), v.slice(at + 1)] : [v];
};
