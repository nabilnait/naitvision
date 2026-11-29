# Open fields

Everything lives in `src/content/site.ts`. Empty fields are simply not shown on the site; nothing breaks.

## Package and booking (top of site.ts)

| Field | Now | What it does |
| --- | --- | --- |
| `offer.spotsLeft` | `2` | 1–3: label "Nog {n} van 3 plaatsen vrij" in the hero, the package card and the closing section. 0: "Volzet · wachtlijst open", and every "Plan een gesprek" becomes "Zet je op de wachtlijst". null: no label. |
| `bookingUrl` | `https://cal.com/naitvision/15min` | Booking link (e.g. Cal.com). Set: "Plan een gesprek" opens it in a new tab. null: goes to /contact. |
| `whatsapp` | `'32485103930'` | null hides every WhatsApp button. |
| `showTerms` | `false` | true: /voorwaarden is linked in the package card and footer, listed in the sitemap and indexable. Leave false until the text is legally checked. |

## Home

| Section | What | Where |
| --- | --- | --- |
| Probleem / reels | Label per reel as "sector · plaats". Labels only show once every reel has one. | `intro.reels[].label` |
| Beeld dat werkt | Optional 16:9 clips under the examples | `impact.media` |

## Every page

| What | Where |
| --- | --- |
| Address (legally required): street, postcode, municipality. Shown in the footer and the structured data once all three are filled in. | `business.address` |
| Photo of the two brothers (≥1600 px wide). Shows next to the about text once the file exists. | `src/assets/broers.jpg` |
| TikTok, LinkedIn links (Instagram is set in `business.instagram`; remove channels you don't use) | `socials` |

## /privacy

| What | Where |
| --- | --- |
| Date last updated | `pages.privacy.updated` |
| Address | `pages.privacy.sections[0]` |
| Retention period for form data | `pages.privacy.sections[3]` |

## FAQ

"Werken jullie ook buiten Limburg?" mentions a travel cost without an amount. Add the region and amount to that answer in `faq.items` once they are fixed.
