# Open fields

Everything lives in `src/content/site.ts`. Empty fields are simply not shown on the site; nothing breaks.

## Package and booking (top of site.ts)

| Field | Now | What it does |
| --- | --- | --- |
| `offer.spotsLeft` | `null` | 1–3: label "Nog {n} van 3 plaatsen vrij" in the hero, the package card and the closing section. 0: "Volzet", and every "Plan een gesprek" becomes "Zet je op de wachtlijst". null: no label. |
| `bookingUrl` | `null` | Booking link (e.g. Cal.com). Set: "Plan een gesprek" opens it in a new tab. null: goes to /contact. |
| `whatsapp` | `'32485103930'` | null hides every WhatsApp button. |
| `showTerms` | `false` | true: /voorwaarden is linked in the package card and footer, listed in the sitemap and indexable. Leave false until the text is legally checked. |

## Home

| Section | What | Where |
| --- | --- | --- |
| Probleem / reels | Label per reel as "sector · plaats" (only Wellness · Dilsen is filled in) | `intro.reels[].label` |
| Beeld dat werkt | Number of projects (hidden while empty) | `impact.stats[1].value` and `.count` |
| Beeld dat werkt | Optional 16:9 clips under the examples | `impact.media` |

## Every page

| What | Where |
| --- | --- |
| Address (legally required; shown in the footer and on /privacy once filled in) | `business.address` |
| Phone (optional) | `business.phone` |
| Instagram, TikTok, LinkedIn links (remove channels you don't use) | `socials` |

## /privacy

| What | Where |
| --- | --- |
| Date last updated | `pages.privacy.updated` |
| Address | `pages.privacy.sections[0]` |
| Retention period for form data | `pages.privacy.sections[3]` |

## FAQ

"Werken jullie ook buiten Limburg?" mentions a travel cost without an amount. Add the region and amount to that answer in `faq.items` once they are fixed.
