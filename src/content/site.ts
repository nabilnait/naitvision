/**
 * ALL copy for the site lives here. Edit text in this file only.
 *
 * Placeholders: any string that starts with "[INVULLEN" is shown on the site
 * with a dashed outline until you replace it. Search this file for
 * "[INVULLEN" to see what is still open.
 *
 * Media: `media` is the base path of a loop in /public/media without extension.
 * The site loads `<media>.mp4` (and `<media>.webm` when `webm: true`) plus the
 * first-frame poster `<media>.webp` (an .avif is made too). Add new loops with `scripts/compress-videos.sh`.
 */

export type Media = {
  /** e.g. '/media/reel-barber'. Leave undefined for a grey placeholder panel. */
  media?: string;
  /** set to true once a .webm version exists next to the .mp4 */
  webm?: boolean;
  /** describes the clip for screen readers */
  alt: string;
  /** shown on the grey panel when there is no media yet */
  slotLabel?: string;
};

/**
 * The monthly package. Change price, minimum or capacity here: the package card, the FAQ,
 * the terms page and the structured data all use these values.
 */
const offer = {
  name: 'Het Limburgse Ondernemers Videosysteem',
  /** euro per month */
  price: 850,
  priceNote: 'excl. btw',
  minMonths: 3,
  maxClients: 3,
  /** 0–3 free places. null = no label. 0 = "Volzet · wachtlijst open" and every "Plan een gesprek" becomes "Zet je op de wachtlijst". */
  spotsLeft: 2 as number | null,
};
const email = 'info@naitvision.be';
/** International format, digits only, e.g. '32470123456'. null = no WhatsApp buttons. */
const whatsapp: string | null = '32485103930';
const euro = (n: number) => `€${n.toLocaleString('nl-BE')}`;

const nl = {
  lang: 'nl-BE',

  offer,
  /** Booking link (e.g. Cal.com). null = "Plan een gesprek" goes to /contact. */
  bookingUrl: 'https://cal.com/naitvision/15min' as string | null,
  whatsapp,
  email,
  /** Set to true once /voorwaarden is legally checked: it then gets linked, indexed and listed in the sitemap. */
  showTerms: false,

  locale: 'nl_BE',

  meta: {
    siteName: 'Naitvision',
    domain: '[INVULLEN: domein, bv. naitvision.be]',
    titleSuffix: ' · Naitvision',
    defaultTitle: 'Naitvision · Elke week zichtbaar met video, voor ondernemers in Limburg',
    defaultDescription:
      "Elke maand 8 verticale video's voor je zaak. Wij bedenken, filmen en monteren, jij staat ongeveer een uur voor de camera. Voor ondernemers in Limburg.",
    ogImage: '/og.png',
  },

  business: {
    name: 'Naitvision',
    founded: '2022',
    region: 'Limburg, België',
    email,
    /** Leave empty to hide. Format as you want it shown, e.g. '+32 470 12 34 56'. */
    phone: '+32 485 10 39 30',
    /** Set at the top of this file (`whatsapp`). */
    whatsapp: whatsapp ?? '',
    /** How the WhatsApp number is shown on the page. */
    whatsappDisplay: '+32 485 10 39 30',
    /** Text that is already filled in when someone opens WhatsApp from the site. */
    whatsappMessage: 'Hallo Naitvision, ik heb interesse in het maandpakket.',
    /** Legally required. Shown in the footer and in the structured data once street, postcode and municipality are filled in. */
    address: { street: '', postalCode: '', locality: '' },
    instagram: { handle: '@naitvision', href: 'https://www.instagram.com/naitvision' },
    /** As shown on the site; the structured data uses it without spaces and dots. */
    vat: 'BE 0788.569.418',
  },

  ui: {
    skip: 'Naar de inhoud',
    menuOpen: 'Menu openen',
    menuClose: 'Menu sluiten',
    mainNav: 'Hoofdmenu',
    prev: 'Vorige',
    next: 'Volgende',
    close: 'Sluiten',
    play: 'Video afspelen',
    whatsappButton: 'WhatsApp',
    whatsappAria: 'Stuur ons een bericht via WhatsApp (opent WhatsApp)',
    socialsLabel: 'Volg ons',
    reviewsPrev: 'Vorige reviews',
    reviewsNext: 'Volgende reviews',
    stars: '5 op 5 sterren',
  },

  nav: [
    { label: 'Het pakket', href: '/#pakket' },
    { label: 'Aanpak', href: '/#aanpak' },
    { label: 'Contact', href: '/contact' },
  ],
  /** Labels for the booking buttons. Where they lead follows `bookingUrl` and `offer.spotsLeft`. */
  cta: {
    plan: 'Plan een gesprek',
    waitlist: 'Zet je op de wachtlijst',
    whatsapp: 'WhatsApp ons',
    spotsFull: 'Volzet · wachtlijst open',
    spotsOne: 'Nog 1 plaats vrij',
    /** {n} and {max} are filled in */
    spotsMany: 'Nog {n} van {max} plaatsen vrij',
  },

  /** Which channels? Remove the ones you do not use. */
  socials: [
    { name: 'Instagram', icon: 'instagram', href: '[INVULLEN: Instagram-link]' },
    { name: 'TikTok', icon: 'tiktok', href: '[INVULLEN: TikTok-link]' },
    { name: 'LinkedIn', icon: 'linkedin', href: '[INVULLEN: LinkedIn-link]' },
  ],

  hero: {
    /** 'watermark' = A (black + logo watermark), 'video' = B (dimmed showreel behind it) */
    variant: 'video' as 'watermark' | 'video',
    /** Option B: up to three 9:16 loops side by side behind the words (one on phones), dimmed to 35%. */
    showreel: [
      { media: '/media/reel-barber', alt: '' },
      { media: '/media/reel-stadion', alt: '' },
      { media: '/media/reel-wellness', alt: '' },
    ] as Media[],
    title: 'Elke week zichtbaar.',
    h1: "8 video's per maand voor Limburgse ondernemers. Jij vertelt, wij filmen en monteren.",
    primary: { label: 'Gratis accountcheck', href: '#accountcheck' },
    secondary: { label: 'Bekijk het pakket', href: '#pakket' },
    scroll: 'Scroll',
  },

  marquee: {
    primary: ["8 video's", '1 shootdag', 'Opbouw per video', 'Postkalender', 'Maandrapport', 'Profielcheck'],
    secondary: ['Horeca', 'Wellness', 'Retail', 'Bouw', 'Events', 'Sport'],
  },

  intro: {
    id: 'waarom',
    title: ['Je weet dat', 'je moet posten.'],
    lead: 'Maar je hebt geen tijd, geen ideeën, en filmen voelt ongemakkelijk. Dus blijft je account stil. Dat lossen wij op: wij komen één keer per maand langs en jij krijgt video\'s die klaar zijn om te posten.',
    /** One line under the lead, in display type. Empty = hidden. */
    punch: 'Jij kent je vak. Wij weten hoe je het vertelt.',
    /** 9:16 reels. `label` = sector · plaats, shown under the centre card. Empty = no label. */
    reels: [
      { media: '/media/reel-barber', alt: 'Reel in een barbershop', label: '' },
      { media: '/media/reel-wellness', alt: 'Reel van een wellnessavond', label: '' },
      { media: '/media/reel-markt', alt: 'Reel op de markt met een ondernemer', label: '' },
      { media: '/media/reel-voetbalkamp', alt: 'Reel van een jeugdvoetbalkamp', label: '' },
      { media: '/media/reel-autodealer', alt: 'Reel bij een autodealer', label: '' },
      { media: '/media/reel-presentatie', alt: 'Reel met een presentatrice aan een desk', label: '' },
      { media: '/media/reel-physio-vr', alt: 'Reel van een kinesitherapiepraktijk met VR-bril', label: '' },
      { media: '/media/reel-gym', alt: 'Reel in een sportschool', label: '' },
    ],
  },

  /** The package section (#pakket). Price, minimum and capacity come from `offer` above. */
  pakket: {
    id: 'pakket',
    title: ['Één systeem.', 'Geen gedoe.'],
    perMonth: '/maand',
    includes: [
      'Contentplan en opbouw per video, uit een kort gesprek met jou',
      '1 shootdag bij jou, ongeveer een uur voor de camera',
      "8 afgewerkte verticale video's (Reels, TikTok, Shorts)",
      'Postkalender met captions',
      'Profielcheck bij de start',
      'Maandrapport van 1 pagina',
    ],
    guarantee: 'Niet tevreden over de eerste maand? Dan krijg je je geld terug.',
    /** {min} and {max} are filled in */
    conditions: 'Minimum {min} maanden. Maximaal {max} bedrijven tegelijk.',
    termsLink: 'Voorwaarden',
  },

  impact: {
    id: 'resultaten',
    title: ['Beeld dat', 'werkt.'],
    lead: '',
    /** `value` is shown big; empty value = stat hidden. `count` + `suffix` drive the count-up. */
    stats: [
      { value: '120M+', count: 120 as number | undefined, suffix: 'M+', label: 'Views voor klanten', labelAbove: true },
      { value: '20+', count: 20 as number | undefined, suffix: '+', label: 'Projecten', labelAbove: true },
      { value: '2022', count: 2022 as number | undefined, suffix: '', label: 'Sinds', labelAbove: true },
    ],
    /** Short examples: client big, result small (empty result = name only). */
    examples: [
      { title: 'FPD Academy (voetbalkamp)', result: '10 reels, 5M+ views in 3 dagen' },
      { title: "Bulkmans Veranda's", result: '360° tour, ±1.000 bezoeken op hun website' },
      { title: 'UPOP', result: '' },
      { title: 'Frijns Unlimited', result: '' },
    ],
    /** Optional 16:9 clips under the examples. Empty = no row. */
    media: [] as Media[],
  },

  process: {
    id: 'aanpak',
    title: ['Zo werkt het'],
    lead: '',
    steps: [
      { title: 'Gesprek', text: '15 minuten. We bekijken je zaak en je socials.' },
      { title: 'Opbouw', text: 'Wij stellen de vragen, jij vertelt. Wij maken er de opbouw van elke video van. Jij zegt enkel ok.' },
      { title: 'Shootdag', text: 'We filmen bij jou. Je vertelt in je eigen woorden, met de kernpunten voor je. Ongeveer een uur voor de camera.' },
      { title: 'Oplevering', text: "8 video's, klaar om te posten." },
    ],
  },

  /** Free account check (#accountcheck). Sent to /api/contact with type "accountcheck". */
  accountcheck: {
    id: 'accountcheck',
    title: ['Weet je niet', 'waar te beginnen?'],
    lead: "Wij bekijken je Instagram of TikTok en nemen een persoonlijke video voor je op: wat ons opvalt, en welke 3 video's wij als eerste voor jouw zaak zouden maken, met de openingszin erbij. Gratis.",
    fields: {
      name: 'Naam',
      company: 'Bedrijf',
      handle: 'Instagram of TikTok',
      handlePlaceholder: '@jouwzaak',
      contact: 'E-mail of gsm',
      contactPlaceholder: 'jij@zaak.be',
    },
    submit: 'Vraag je accountcheck aan',
    success: 'Bedankt. We bekijken je account en sturen je 3 video-ideeën.',
  },

  services: {
    id: 'ook-mogelijk',
    title: ['Ook mogelijk'],
    lead: "Liever een losse opdracht? We doen ook fotografie, bedrijfsvideo's en aftermovies, 360° virtuele tours en livestreams.",
    items: [
      { icon: 'camera', title: 'Fotografie' },
      { icon: 'video', title: 'Bedrijfsvideo' },
      { icon: 'clapperboard', title: 'Aftermovie' },
      { icon: 'rotate3d', title: '360° tour' },
      { icon: 'radio', title: 'Livestream' },
    ],
  },

  about: {
    id: 'over-ons',
    title: ['Twee broers.', 'Één blik.'],
    /** Photo: put it at src/assets/broers.jpg (≥1600 px wide). Missing file = text only. */
    photoAlt: 'De twee broers van Naitvision',
    text: `Naitvision is een productiehuis uit Limburg, opgericht in 2022 door twee broers. Wij doen alles zelf: van het plan tot de opname en de montage. Je werkt rechtstreeks met de mensen die je content maken, zonder tussenpersonen of doorgeefluik. We werken met maximaal ${offer.maxClients} bedrijven tegelijk, zodat elk bedrijf onze volle aandacht krijgt.`,
  },

  /** Client reviews (#reviews), shown right after "Beeld dat werkt". Add or remove items freely. No dates are shown. */
  reviewsSection: {
    id: 'reviews',
    title: ['Wat klanten', 'zeggen.'],
  },
  reviews: [
    { quote: 'Vriendelijk, betrouwbaar en bekwaam. Ze denken voor je en werken naar de beste uitkomst toe.', name: 'I.C.', company: "IMC Catering – O'Délices" },
    { quote: 'Professioneel en uitstekend werk. Een aanrader om je diensten of producten in beeld te brengen.', name: 'I.J.', company: 'Frijns Unlimited' },
    { quote: 'Van het eerste contact tot het eindresultaat verliep de samenwerking professioneel en heel vlot.', name: 'N.', company: 'De Link Asse' },
    { quote: 'Creatief, meedenkend en werk van de hoogste kwaliteit. Altijd een aangename en vlotte samenwerking.', name: 'M.C.', company: 'Fresh Tray' },
    { quote: 'Samenwerken met Naitvision was altijd top, zowel in communicatie als in beeld. Ze filmen je niet alleen, ze denken ook mee over ideeën die je verder brengen.', name: 'O.N.', company: 'OussiFooty' },
  ] as { quote: string; name: string; company: string }[],

  faq: {
    id: 'faq',
    title: ['Vaak', 'gevraagd'],
    items: [
      { q: 'Wat kost het?', a: `${euro(offer.price)} per maand ${offer.priceNote}, minimum ${offer.minMonths} maanden. Ben je niet tevreden over de eerste maand, dan krijg je je geld terug.` },
      { q: `Waarom minimum ${offer.minMonths} maanden?`, a: "De eerste maand leren we je zaak en je publiek kennen. Pas na een paar maanden zie je welke video's het best werken, en daar sturen we op bij. Daarna kun je maandelijks opzeggen, met 1 maand opzegtermijn. En ben je niet tevreden over de eerste maand, dan krijg je je geld terug." },
      { q: 'Moet ik zelf iets voorbereiden?', a: 'Bijna niets. Eén keer per maand stellen we je een paar vragen over je zaak, in een kort telefoontje of via spraakberichten, wanneer het jou past. Daar maken wij de opbouw van elke video van. Op de shootdag vertel je het in je eigen woorden, met de kernpunten voor je.' },
      { q: 'Ik sta niet graag voor de camera.', a: "Dat hoeft niet altijd. Een deel van de video's werkt zonder gezicht: je zaak, je product, je team aan het werk. En wie wel voor de camera staat, hoeft niets uit het hoofd te leren: je vertelt over je eigen vak, met de kernpunten voor je." },
      { q: 'Hoe vaak komen jullie filmen?', a: 'Eén keer per maand, op een vaste dag die we samen kiezen.' },
      { q: "Posten jullie de video's ook?", a: "Je post ze zelf. Je krijgt een postkalender met datum en caption per video, zodat het maar een paar minuten werk is." },
      { q: 'Wie is eigenaar van de beelden?', a: "Je mag alle opgeleverde video's onbeperkt gebruiken. Wij tonen ze soms in ons portfolio, tenzij je dat liever niet hebt." },
      { q: 'Werken jullie ook buiten Limburg?', a: 'We werken vooral in Limburg. Verder kan, met een verplaatsingskost.' },
      { q: 'Kan ik ook één losse opdracht boeken?', a: "Ja. Fotografie, bedrijfsvideo's, aftermovies, 360° tours en livestreams boek je per opdracht." },
    ],
  },

  finalCta: {
    trail: 'Jouw zet.',
    /** Shown when `offer.spotsLeft` is null; otherwise the places label is shown. */
    line: 'Laten we iets sterks maken.',
  },

  footer: {
    contactTitle: 'Contact',
    regionTitle: 'Regio',
    legalTitle: 'Juridisch',
    sitemapTitle: 'Sitemap',
    whatsappLabel: 'WhatsApp',
    privacy: { label: 'Privacy', href: '/privacy' },
    terms: { label: 'Voorwaarden', href: '/voorwaarden' },
    sitemap: [
      { label: 'Home', href: '/' },
      { label: 'Het pakket', href: '/#pakket' },
      { label: 'Aanpak', href: '/#aanpak' },
      { label: 'Accountcheck', href: '/#accountcheck' },
      { label: 'Contact', href: '/contact' },
    ],
    vatLabel: 'BTW',
  },

  pages: {
    contact: {
      title: 'Vertel ons wat je nodig hebt',
      /** Shown instead of the title when the page is opened with ?type=wachtlijst */
      waitlistTitle: 'Zet je op de wachtlijst',
      metaTitle: 'Contact',
      metaDescription: 'Plan een gesprek met Naitvision. Vertel ons wat je nodig hebt; we nemen zelf contact met je op.',
      intro: 'Een paar zinnen volstaan. We nemen zelf contact met je op.',
      fields: {
        name: 'Naam',
        company: 'Bedrijf',
        email: 'E-mail',
        phone: 'Telefoon (optioneel)',
        needs: 'Waarvoor?',
        message: 'Bericht',
        messagePlaceholder: 'Wat doet je zaak, en wat wil je in beeld brengen?',
      },
      /** The first one is selected by default. */
      needs: ['Het maandpakket', 'Losse opdracht', 'Iets anders'],
      submit: 'Verstuur',
      sending: 'Bezig met versturen',
      success: 'Bedankt. Je bericht is verstuurd en we nemen contact met je op.',
      unavailable: 'Het formulier is tijdelijk niet beschikbaar. Contacteer ons rechtstreeks via de gegevens hiernaast.',
      errors: {
        required: 'Vul dit veld in.',
        email: 'Dit e-mailadres klopt niet. Controleer of er een @ en een domein in staan.',
        contact: 'Vul een geldig e-mailadres of gsm-nummer in.',
        turnstile: 'De spamcontrole is niet gelukt. Vernieuw de pagina en probeer opnieuw.',
        server: 'Versturen is niet gelukt. Probeer het opnieuw, of mail ons rechtstreeks.',
      },
      directTitle: 'Liever rechtstreeks?',
      directWhatsapp: 'Stuur een WhatsApp',
      directEmail: 'Mail ons',
      directPhone: 'Bel ons',
    },
    privacy: {
      title: 'Privacy',
      metaTitle: 'Privacy',
      metaDescription: 'Welke gegevens Naitvision verzamelt via deze website, waarom, en hoe lang we ze bijhouden.',
      updated: 'Laatst bijgewerkt: [INVULLEN: datum]',
      sections: [
        {
          h: 'Wie zijn wij',
          p: ['Naitvision, btw-nummer BE 0788.569.418. Adres: [INVULLEN: adres]. Vragen over je gegevens stuur je naar info@naitvision.be.'],
        },
        {
          h: 'Wat de formulieren verzamelen',
          p: [
            'Contactformulier en wachtlijst: je naam, bedrijf, e-mailadres, telefoonnummer (als je het invult), wat je zoekt en je bericht.',
            'Accountcheck: je naam, bedrijf, je Instagram- of TikTok-naam en je e-mailadres of gsm-nummer.',
            'We gebruiken die gegevens alleen om je aanvraag te beantwoorden en, als we samenwerken, om die samenwerking op te volgen. We verkopen of delen ze niet voor marketing.',
          ],
        },
        {
          h: 'Hoe het verstuurd wordt',
          p: [
            'Je bericht gaat via de e-maildienst Resend naar onze mailbox. Cloudflare Turnstile controleert of het formulier door een mens werd ingevuld; daarvoor verwerkt Cloudflare technische gegevens van je browser.',
          ],
        },
        {
          h: 'Hoe lang we het bewaren',
          p: ['[INVULLEN: bewaartermijn, bv. tot 2 jaar na het laatste contact, of zolang we samenwerken plus de wettelijke boekhoudtermijn].'],
        },
        {
          h: 'Statistieken zonder cookies',
          p: [
            'We meten het bezoek aan deze site met Cloudflare Web Analytics. Dat werkt zonder cookies en zonder je te volgen over andere sites. Daarom zie je geen cookiebanner.',
          ],
        },
        {
          h: 'Je rechten',
          p: [
            'Je kan altijd vragen welke gegevens we van je hebben, ze laten aanpassen of laten verwijderen. Mail naar info@naitvision.be. Ben je niet tevreden over hoe we ermee omgaan, dan kan je klacht indienen bij de Gegevensbeschermingsautoriteit (gegevensbeschermingsautoriteit.be).',
          ],
        },
      ],
    },
    /** /voorwaarden. Only linked and indexed when `showTerms` is true. */
    terms: {
      title: 'Voorwaarden',
      metaTitle: 'Voorwaarden',
      metaDescription: `Voorwaarden voor ${offer.name} van Naitvision.`,
      intro: `Dit zijn de afspraken voor ${offer.name}, in gewone taal.`,
      sections: [
        { h: 'Pakket en prijs', p: [`${euro(offer.price)} per maand ${offer.priceNote}, minimum ${offer.minMonths} maanden.`] },
        { h: 'Betaling', p: ['Je betaalt maandelijks vooraf, voor de shoot.'] },
        {
          h: 'Garantie eerste maand',
          p: [
            "Ben je niet tevreden over de video's van de eerste maand, dan betalen we die maand terug.",
            "Voorwaarden: je keurde de opbouw goed vóór de shoot, je was aanwezig op de afgesproken shootdag, je meldt het binnen 7 dagen na de oplevering, en je gebruikt de video's van die maand dan niet.",
            'De garantie gaat over tevredenheid met het werk, niet over views of bereik, en geldt enkel voor de eerste maand.',
          ],
        },
        { h: 'Opbouw', p: ['Goedkeuring tegen een vaste datum. Geen antwoord = we filmen het voorstel.'] },
        { h: 'Feedback', p: ['Je krijgt 1 feedbackronde per video. Reageer je niet binnen 48 uur, dan is de video goedgekeurd.'] },
        { h: 'Shoot verzetten', p: ['Verzetten is gratis tot 48 uur vooraf. Later telt de shoot als gebeurd.'] },
        { h: 'Posten', p: ["Je post de video's zelf, volgens de postkalender."] },
        { h: 'Beeldrechten', p: ["Je mag alle opgeleverde video's onbeperkt gebruiken. Wij mogen ze tonen in ons portfolio, tenzij anders afgesproken."] },
        { h: 'Opzeggen', p: ['Na de minimumperiode kun je opzeggen, met 1 maand opzegtermijn.'] },
        { h: 'Resultaten', p: ['We geven geen garanties op views of bereik.'] },
        { h: 'Losse opdrachten', p: ['Losse opdrachten gebeuren op offerte.'] },
      ],
    },
    notFound: {
      title: 'Deze zet bestaat niet.',
      text: 'De pagina die je zoekt is verplaatst of bestaat niet meer.',
      button: { label: 'Terug naar home', href: '/' },
      metaTitle: 'Pagina niet gevonden',
    },
  },
};

export type SiteContent = typeof nl;
export const content = { nl } satisfies Record<string, SiteContent>;
