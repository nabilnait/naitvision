import { content, type SiteContent } from '../content/site';

export type Lang = keyof typeof content;
export const defaultLang: Lang = 'nl';

/** Returns all copy for a language. Only 'nl' exists for now; add 'en' to content later. */
export function t(lang: Lang = defaultLang): SiteContent {
  return content[lang] ?? content[defaultLang];
}

/** True when a string still holds a placeholder to be supplied. */
export const isTodo = (s: string | undefined | null) => !!s && s.includes('[INVULLEN');

/**
 * Placeholders are visible in `astro dev` and in builds with SHOW_PLACEHOLDERS=1.
 * In a normal production build they are removed.
 */
export const showTodos =
  import.meta.env.DEV || (typeof process !== 'undefined' && process.env?.SHOW_PLACEHOLDERS === '1');

/**
 * Text ready to render. In production, every sentence that contains a placeholder is dropped;
 * an empty string means "leave this item out".
 */
export function clean(s: string | undefined | null): string {
  if (!s) return '';
  if (!isTodo(s) || showTodos) return s;
  return s
    .split(/(?<=[.!?])\s+/)
    .filter((part) => !isTodo(part))
    .join(' ')
    .trim();
}

/** True when there is something to render for this text. */
export const present = (s: string | undefined | null) => clean(s) !== '';

/** wa.me link for a number in international format (digits only), with an optional pre-filled message. */
export const whatsappHref = (number: string, message = '') =>
  `https://wa.me/${number.replace(/\D/g, '')}${message ? `?text=${encodeURIComponent(message)}` : ''}`;

/** "Straat 1, 3600 Genk", or '' while any part is empty. */
export const addressLine = (a: { street: string; postalCode: string; locality: string }) =>
  a.street.trim() && a.postalCode.trim() && a.locality.trim() ? `${a.street.trim()}, ${a.postalCode.trim()} ${a.locality.trim()}` : '';

/** True when a link points somewhere real. */
export const isRealHref = (s: string | undefined | null) => !!s && !isTodo(s);

/** A contact detail or link: real, or a placeholder that may be shown in dev. */
export const showDetail = (s: string | undefined | null) => isRealHref(s) || (showTodos && !!s);

/** Colour level of the places dot: open (2+), last (1), full (0), or null when there is no label. */
export function spotsLevel(c: SiteContent): 'open' | 'last' | 'full' | null {
  const n = c.offer.spotsLeft;
  if (n === null || n === undefined || Number.isNaN(n)) return null;
  return n <= 0 ? 'full' : n === 1 ? 'last' : 'open';
}

/** "Nog 2 van 3 plaatsen vrij", "Nog 1 plaats vrij", "Volzet · wachtlijst open", or null when `offer.spotsLeft` is null. */
export function spotsLabel(c: SiteContent): string | null {
  const n = c.offer.spotsLeft;
  if (n === null || n === undefined || Number.isNaN(n)) return null;
  if (n <= 0) return c.cta.spotsFull;
  if (n === 1) return c.cta.spotsOne;
  return c.cta.spotsMany.replace('{n}', String(n)).replace('{max}', String(c.offer.maxClients));
}

/**
 * Where every "Plan een gesprek" button goes.
 * spotsLeft 0 → waitlist form; bookingUrl set → booking page in a new tab; otherwise /contact.
 */
export function planCta(c: SiteContent): { label: string; href: string; external: boolean } {
  if (c.offer.spotsLeft === 0) return { label: c.cta.waitlist, href: '/contact?type=wachtlijst', external: false };
  if (c.bookingUrl) return { label: c.cta.plan, href: c.bookingUrl, external: true };
  return { label: c.cta.plan, href: '/contact', external: false };
}

/** Price as shown on the site, e.g. "€850". */
export const euro = (n: number) => `€${n.toLocaleString('nl-BE')}`;
