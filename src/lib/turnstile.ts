/**
 * Turnstile site key for the forms (public, not a secret).
 * Order: build variable PUBLIC_TURNSTILE_SITE_KEY, then TURNSTILE_SITE_KEY in wrangler.jsonc.
 * In `astro dev` Cloudflare's always-passing test key is used, because the real key only works on the live hostnames.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

export function turnstileSiteKey(): string {
  if (import.meta.env.DEV) return '1x00000000000000000000AA';
  const fromEnv = (import.meta.env.PUBLIC_TURNSTILE_SITE_KEY ?? process.env.PUBLIC_TURNSTILE_SITE_KEY) as string | undefined;
  if (fromEnv) return fromEnv;
  try {
    const raw = readFileSync(join(process.cwd(), 'wrangler.jsonc'), 'utf8');
    const m = raw.match(/"TURNSTILE_SITE_KEY"\s*:\s*"([^"]+)"/);
    if (m) return m[1];
  } catch {}
  return '';
}
