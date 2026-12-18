/**
 * Long-tail on-page SEO content for existing collection pages.
 *
 * One entry per collection key (color route, /bouquets, single-color, mixed,
 * zodiac, mother's day). Each entry holds the short intro paragraph that goes
 * directly under the existing H1 ("mirror" effect), plus a body block of
 * 2-3 H2/H3 sections and a closing sentence whose internal links keep the
 * exact anchor text the user requested, ordered low → high search volume.
 *
 * RULES baked in:
 *  - The page H1 is never overridden here — only intro + H2/H3 + copy.
 *  - Internal anchors must match the keyword EXACTLY (case is preserved).
 *  - "DATOS LIMITADOS" pages stay generic — no invented keywords.
 *  - EN entries use clean root paths, ES entries use /es native slugs (no
 *    auto-localization needed via LocalizedRouter).
 */

export interface LongTailLink {
  /** Anchor text — must equal the keyword exactly. */
  anchor: string;
  /** Internal route. EN: "/…", ES: "/es/…" (native). */
  to: string;
}

export interface LongTailContent {
  /** Short 1-2 line intro placed immediately under the existing H1. */
  intro: string;
  /** 2-3 sections — every heading is H2/H3, never a second H1. */
  sections: Array<{ h2: string; body: string }>;
  /**
   * Closing sentence that hosts the internal links. Use `{{0}}`, `{{1}}`, …
   * placeholders matching the `links` array order.
   */
  closing: string;
  /** Internal links, ordered LOW → HIGH search volume. */
  links: LongTailLink[];
  /**
   * Optional differentiator string (one of this page's long-tail variants),
   * used to compose per-page alt text when a hero image is available.
   */
  altVariant?: string;
}

export interface LongTailEntry {
  en: LongTailContent;
  es: LongTailContent;
}

/** All long-tail SEO blocks keyed by collection. */
export const LONG_TAIL_SEO: Record<string, LongTailEntry> = {
  // ───────────── A. ROSES BY COLOR (EN root) ─────────────
  "color:red": {
    en: {
      intro:
        "Red roses delivery in Miami, hand-tied in our atelier and on their way the same day when you order before 3 PM.",
      sections: [
        {
          h2: "The color that never needs translating",
          body: "Red roses say what words sometimes can't: I love you, forgive me, marry me. Scarlet Devotion is pure red; Crimson & Ivory and Midnight Amour pair it with ivory or fuchsia.",
        },
        {
          h2: "Every gesture has its size",
          body: "You choose the size, up to 300 roses: every stem is cut and arranged the day you order, then wrapped by hand in Miami.",
        },
      ],
      closing: "Prefer a softer palette? Try our {{0}}, browse the full {{1}} catalog or explore every variety of {{2}}.",
      links: [
        { anchor: "pink roses bouquet", to: "/bouquets/pink-roses" },
        { anchor: "rose bouquet", to: "/bouquets" },
        { anchor: "roses", to: "/bouquets" },
      ],
      altVariant: "Red roses bouquet — Amorelia Luxury Floral Gifts Miami",
    },
    es: {
      intro:
        "Rosas rojas a domicilio en Miami, armadas a mano en nuestro estudio y en camino el mismo día si pides antes de las 3 p. m.",
      sections: [
        {
          h2: "El color que no necesita traducción",
          body: "Las rosas rojas dicen lo que a veces no sale en palabras: te amo, perdóname, ¿te casas conmigo? Scarlet Devotion es rojo puro; Crimson & Ivory y Midnight Amour lo acompañan con marfil o fucsia.",
        },
        {
          h2: "Cada gesto tiene su tamaño",
          body: "Tú eliges el tamaño, hasta 300 rosas: cada tallo se corta y se arma el día de tu pedido, y se envuelve a mano en Miami.",
        },
      ],
      closing: "Si prefieres un tono más suave, mira nuestras {{0}}, todo el {{1}} disponible o el catálogo completo de {{2}}.",
      links: [
        { anchor: "rosas rosadas", to: "/es/bouquets/rosas-rosadas" },
        { anchor: "ramo de rosas", to: "/es/bouquets" },
        { anchor: "rosas", to: "/es/bouquets" },
      ],
      altVariant: "Ramo de rosas rojas naturales — Amorelia Luxury Floral Gifts Miami",
    },
  },

  "color:white": {
    en: {
      intro:
        "White roses delivery in Miami for moments that call for calm and grace, same day before 3 PM.",
      sections: [
        {
          h2: "Quiet, never plain",
          body: "White is the color of weddings, baptisms and new beginnings, and of the words we choose carefully. Ivory Elegance is all white; Eternal Grace softens it with light pink.",
        },
        {
          h2: "For celebrations and for comfort",
          body: "A white roses bouquet also says \"I'm with you\" when someone is grieving. Every bouquet is hand-wrapped in Miami and can carry your message on a handwritten card.",
        },
      ],
      closing: "Pair them with a soft {{0}} blend, explore the full {{1}} or browse all our {{2}}.",
      links: [
        { anchor: "pink and white roses", to: "/bouquets/pink-roses" },
        { anchor: "white roses bouquet", to: "/bouquets" },
        { anchor: "roses", to: "/bouquets" },
      ],
      altVariant: "White roses bouquet for wedding delivery in Miami",
    },
    es: {
      intro:
        "Rosas blancas a domicilio en Miami para los momentos que piden calma y elegancia, el mismo día antes de las 3 p. m.",
      sections: [
        {
          h2: "Serenas, nunca simples",
          body: "El blanco es el color de las bodas, los bautizos y los nuevos comienzos, y de las palabras que se eligen con cuidado. Ivory Elegance es todo blanco; Eternal Grace lo suaviza con rosa claro.",
        },
        {
          h2: "Para celebrar y para acompañar",
          body: "Un ramo de rosas blancas también dice «estoy contigo» cuando alguien está de duelo. Cada ramo se envuelve a mano en Miami y puede llevar tu mensaje en una tarjeta escrita a mano.",
        },
      ],
      closing: "Para un tono más intenso prueba con {{0}}, mira todo nuestro {{1}} o el catálogo completo de {{2}}.",
      links: [
        { anchor: "rosas rojas", to: "/es/bouquets/rosas-rojas" },
        { anchor: "ramo de rosas", to: "/es/bouquets" },
        { anchor: "rosas", to: "/es/bouquets" },
      ],
      altVariant: "Ramo de rosas blancas naturales — Miami",
    },
  },

  "color:pink": {
    en: {
      intro:
        "Pink roses delivery in Miami, from blush to fuchsia, hand-tied and delivered the same day before 3 PM.",
      sections: [
        {
          h2: "Every shade has its own mood",
          body: "Soft pink feels tender, hot pink feels like a party. Blush Petals stays gentle and coral; Fuchsia Glow goes bold; Rosé Affair sets both against black paper.",
        },
        {
          h2: "The easiest yes",
          body: "Birthdays, new moms, a thank-you or a first date: a pink roses bouquet fits almost any reason, and you choose the size, up to 300 roses. We trim every stem and hand-tie the bouquet the same day you order.",
        },
      ],
      closing: "If you want something bolder check our {{0}}, browse every {{1}} or our full collection of {{2}}.",
      links: [
        { anchor: "red roses bouquet", to: "/bouquets/red-roses" },
        { anchor: "flower bouquet pink roses", to: "/bouquets" },
        { anchor: "roses", to: "/bouquets" },
      ],
      altVariant: "Hot pink roses bouquet delivered in Miami",
    },
    es: {
      intro:
        "Rosas rosadas a domicilio en Miami, del rosa suave al fucsia, armadas a mano y entregadas el mismo día antes de las 3 p. m.",
      sections: [
        {
          h2: "Cada tono tiene su ánimo",
          body: "El rosa suave es ternura; el fucsia, fiesta. Blush Petals es dulce y coral; Fuchsia Glow es intenso; Rosé Affair pone los dos sobre papel negro.",
        },
        {
          h2: "El regalo que siempre acierta",
          body: "Cumpleaños, una mamá recién estrenada, un gracias o una primera cita: un ramo de rosas rosadas encaja en casi todo, y tú eliges el tamaño, hasta 300 rosas. Recortamos cada tallo y lo armamos a mano el mismo día de tu pedido.",
        },
      ],
      closing: "También puedes ver nuestras {{0}}, todo el {{1}} disponible o el catálogo completo de {{2}}.",
      links: [
        { anchor: "rosas amarillas", to: "/es/bouquets/rosas-amarillas" },
        { anchor: "ramo de rosas", to: "/es/bouquets" },
        { anchor: "rosas", to: "/es/bouquets" },
      ],
      altVariant: "Ramo de rosas rosadas naturales — Miami",
    },
  },

  "color:yellow": {
    en: {
      intro:
        "Yellow roses delivery in Miami, sunshine you can hold: order before 3 PM and they arrive today.",
      sections: [
        {
          h2: "Joy, friendship, good news",
          body: "Yellow is the color of \"congratulations\" and \"get well soon.\" Golden Sunshine is all yellow; Sunlit Meadow mixes it with white, and Sunburst Duo with orange.",
        },
        {
          h2: "A gift that brightens a room",
          body: "For a promotion, a graduation or a friend who needs a smile, you choose the size, up to 300 yellow roses, wrapped by hand in our Miami atelier.",
        },
      ],
      closing: "Looking for warmer tones? Try {{0}}, browse the full {{1}} or our complete {{2}} catalog.",
      links: [
        { anchor: "orange roses bouquet", to: "/bouquets/orange-roses" },
        { anchor: "yellow roses bouquet", to: "/bouquets" },
        { anchor: "roses", to: "/bouquets" },
      ],
      altVariant: "Yellow roses bouquet for birthday delivery Miami",
    },
    es: {
      intro:
        "Rosas amarillas a domicilio en Miami, sol en un ramo: pídelas antes de las 3 p. m. y llegan hoy mismo.",
      sections: [
        {
          h2: "Alegría, amistad, buenas noticias",
          body: "El amarillo es el color de «felicidades» y de «que te mejores». Golden Sunshine es todo amarillo; Sunlit Meadow lo mezcla con blanco y Sunburst Duo con naranja.",
        },
        {
          h2: "Un regalo que ilumina",
          body: "Para un ascenso, una graduación o una amiga que necesita una sonrisa, tú eliges el tamaño, hasta 300 rosas amarillas, envueltas a mano en nuestro estudio de Miami.",
        },
      ],
      closing: "Para tonos más cálidos prueba {{0}}, mira todo el {{1}} o el catálogo completo de {{2}}.",
      links: [
        { anchor: "rosas rojas", to: "/es/bouquets/rosas-rojas" },
        { anchor: "ramo de rosas", to: "/es/bouquets" },
        { anchor: "rosas", to: "/es/bouquets" },
      ],
      altVariant: "Ramo de rosas amarillas naturales — Miami",
    },
  },

  "color:black": {
    en: {
      intro:
        "Black roses delivery in Miami for gifts that want to be unforgettable, delivered the same day before 3 PM.",
      sections: [
        {
          h2: "How we make them",
          body: "Black roses don't grow in nature: we dye them through the stem, so the color rises into every petal. Onyx Rose is all black; Monochrome pairs it with white and Rosé Noir with pink.",
        },
        {
          h2: "Elegant, a little daring",
          body: "For someone with a bold style, a gothic touch or a dramatic surprise. Made by hand in Miami; for big sizes, order a day ahead.",
        },
      ],
      closing: "If you want another rare tone, see our {{0}}, the full {{1}} or our complete catalog of {{2}}.",
      links: [
        { anchor: "purple roses bouquet", to: "/bouquets/purple-roses" },
        { anchor: "black rose bouquet", to: "/bouquets" },
        { anchor: "roses", to: "/bouquets" },
      ],
      altVariant: "Black rose bouquet — Amorelia Luxury Floral Gifts Miami",
    },
    es: {
      intro:
        "Rosas negras a domicilio en Miami para regalos que quieren ser inolvidables, entregadas el mismo día antes de las 3 p. m.",
      sections: [
        {
          h2: "Cómo las hacemos",
          body: "Las rosas negras no existen en la naturaleza: las teñimos por el tallo, y el color sube hasta cada pétalo. Onyx Rose es todo negro; Monochrome lo combina con blanco y Rosé Noir con rosado.",
        },
        {
          h2: "Elegantes y un poco atrevidas",
          body: "Para alguien de estilo audaz, un toque gótico o una sorpresa con drama. Hecho a mano en Miami; los tamaños grandes conviene pedirlos con un día de anticipación.",
        },
      ],
      closing: "Para otro tono raro mira {{0}}, todo el {{1}} o el catálogo completo de {{2}}.",
      links: [
        { anchor: "rosas azules", to: "/es/bouquets/rosas-azules" },
        { anchor: "ramo de rosas", to: "/es/bouquets" },
        { anchor: "rosas", to: "/es/bouquets" },
      ],
      altVariant: "Ramo de rosas negras teñidas por el tallo — Miami",
    },
  },

  "color:blue": {
    en: {
      intro:
        "Blue roses delivery in Miami, the rose that nature never made, delivered the same day before 3 PM.",
      sections: [
        {
          h2: "Dyed through the stem",
          body: "We give our roses their blue by letting the color travel up the stem into each petal. Sapphire Dream is deep blue; Azure Tide mixes blue with white.",
        },
        {
          h2: "For the extraordinary",
          body: "Blue stands for the unexpected, a perfect fit for a boyfriend, a gender reveal or someone who has everything. Our florists finish each blue roses bouquet by hand in Miami.",
        },
      ],
      closing: "Want something equally distinctive? Try {{0}}, browse the full {{1}} or all our {{2}}.",
      links: [
        { anchor: "green roses bouquet", to: "/bouquets/green-roses" },
        { anchor: "blue roses bouquet", to: "/bouquets" },
        { anchor: "roses", to: "/bouquets" },
      ],
      altVariant: "Blue roses bouquet — same-day Miami delivery",
    },
    es: {
      intro:
        "Rosas azules a domicilio en Miami, la rosa que la naturaleza nunca hizo, entregadas el mismo día antes de las 3 p. m.",
      sections: [
        {
          h2: "Teñidas por el tallo",
          body: "Les damos el azul dejando que el color suba por el tallo hasta cada pétalo. Sapphire Dream es azul intenso; Azure Tide mezcla azul y blanco.",
        },
        {
          h2: "Para lo extraordinario",
          body: "El azul es lo inesperado: perfecto para un novio, una revelación de género o alguien que ya lo tiene todo. Nuestras floristas terminan cada ramo de rosas azules a mano en Miami.",
        },
      ],
      closing: "Si quieres otro tono raro mira {{0}}, todo el {{1}} o el catálogo completo de {{2}}.",
      links: [
        { anchor: "rosas moradas", to: "/es/bouquets/rosas-moradas" },
        { anchor: "ramo de rosas", to: "/es/bouquets" },
        { anchor: "rosas", to: "/es/bouquets" },
      ],
      altVariant: "Ramo de rosas azules — Miami",
    },
  },

  "color:purple": {
    en: {
      intro:
        "Purple roses delivery in Miami, from soft lilac to deep violet, ready the same day before 3 PM.",
      sections: [
        {
          h2: "A color with presence",
          body: "Purple has always meant admiration and a touch of royalty. Violet Majesty is all purple; Pastel Reverie blends it with white and pink, and Regal Romance with red and white.",
        },
        {
          h2: "When you want to say \"you're special.\"",
          body: "For an admired mother, a graduate or a love that feels like a fairy tale, there's a purple roses bouquet, hand-tied in Miami, ready to say it for you.",
        },
      ],
      closing: "Prefer something with more warmth? See our {{0}}, the full {{1}} or every variety of {{2}}.",
      links: [
        { anchor: "blue roses bouquet", to: "/bouquets/blue-roses" },
        { anchor: "purple roses bouquet", to: "/bouquets" },
        { anchor: "roses", to: "/bouquets" },
      ],
      altVariant: "Bunch of purple roses — Amorelia Luxury Floral Gifts Miami",
    },
    es: {
      intro:
        "Rosas moradas a domicilio en Miami, del lila suave al violeta intenso, listas el mismo día antes de las 3 p. m.",
      sections: [
        {
          h2: "Un color con presencia",
          body: "El morado siempre ha significado admiración y un toque de realeza. Violet Majesty es todo morado; Pastel Reverie lo mezcla con blanco y rosado, y Regal Romance con rojo y blanco.",
        },
        {
          h2: "Para decir «eres especial»",
          body: "Para una madre admirada, un graduado o un amor de cuento, hay un ramo de rosas moradas, armado a mano en Miami, listo para decirlo por ti.",
        },
      ],
      closing: "Si quieres un tono más cálido mira {{0}}, todo el {{1}} o el catálogo completo de {{2}}.",
      links: [
        { anchor: "rosas naranjas", to: "/es/bouquets/rosas-naranjas" },
        { anchor: "ramo de rosas", to: "/es/bouquets" },
        { anchor: "rosas", to: "/es/bouquets" },
      ],
      altVariant: "Ramo de rosas moradas — Miami",
    },
  },

  "color:orange": {
    en: {
      intro:
        "Orange roses delivery in Miami, warm as a Florida sunset, arriving the same day when you order by 3 PM.",
      sections: [
        {
          h2: "Energy and enthusiasm",
          body: "Orange celebrates new projects, achievements and the people who light up a room. Amber Radiance is pure orange; Sunkissed pairs it with white and Autumn Glow with white and purple.",
        },
        {
          h2: "A different kind of thank you",
          body: "For a colleague, a new job or a friend who deserves a cheer, send orange roses, each stem cut and hand-arranged in our Miami atelier on the day of your order.",
        },
      ],
      closing: "Want pure brightness instead? See our {{0}}, the full {{1}} or all our {{2}}.",
      links: [
        { anchor: "yellow roses bouquet", to: "/bouquets/yellow-roses" },
        { anchor: "bouquet orange roses", to: "/bouquets" },
        { anchor: "roses", to: "/bouquets" },
      ],
      altVariant: "Orange roses bouquet — Miami delivery",
    },
    es: {
      intro:
        "Rosas naranjas a domicilio en Miami, cálidas como un atardecer en Florida, que llegan el mismo día cuando pides antes de las 3 p. m.",
      sections: [
        {
          h2: "Energía y entusiasmo",
          body: "El naranja celebra proyectos nuevos, logros y a las personas que iluminan un lugar. Amber Radiance es naranja puro; Sunkissed lo combina con blanco y Autumn Glow con blanco y morado.",
        },
        {
          h2: "Un gracias diferente",
          body: "Para un compañero, un trabajo nuevo o una amiga que merece un aplauso, envía rosas naranjas: cortamos y armamos a mano cada tallo en nuestro estudio de Miami el día de tu pedido.",
        },
      ],
      closing: "Si prefieres un tono más raro mira {{0}}, todo el {{1}} o el catálogo completo de {{2}}.",
      links: [
        { anchor: "rosas verdes", to: "/es/bouquets/rosas-verdes" },
        { anchor: "ramo de rosas", to: "/es/bouquets" },
        { anchor: "rosas", to: "/es/bouquets" },
      ],
      altVariant: "Ramo de rosas naranjas — Miami",
    },
  },

  // Green — DATOS LIMITADOS: generic copy, no invented keywords.
  "color:green": {
    en: {
      intro:
        "Green roses delivery in Miami, a rare and fresh choice, with same-day delivery for orders placed before 3 PM.",
      sections: [
        {
          h2: "A green that starts in the stem",
          body: "We add it from below, and the color slowly climbs until it fills each petal. Emerald Whisper is our green bouquet.",
        },
        {
          h2: "For new beginnings",
          body: "Green speaks of growth, hope and luck: a new home, a new business or a fresh start. A green roses bouquet that feels as new as the moment, wrapped by hand in Miami.",
        },
      ],
      closing: "Browse other unusual tones with our {{0}}, the full {{1}} or every variety of {{2}}.",
      links: [
        { anchor: "orange roses bouquet", to: "/bouquets/orange-roses" },
        { anchor: "rose bouquet", to: "/bouquets" },
        { anchor: "roses", to: "/bouquets" },
      ],
      altVariant: "Green roses arrangement — Amorelia Luxury Floral Gifts Miami",
    },
    es: {
      intro:
        "Rosas verdes a domicilio en Miami, una elección poco común y fresca, con entrega hoy mismo si pides antes de las 3 p. m.",
      sections: [
        {
          h2: "Un verde que nace del tallo",
          body: "Se lo damos desde abajo: el color sube poco a poco hasta llenar cada pétalo. Emerald Whisper es nuestro ramo verde.",
        },
        {
          h2: "Para los nuevos comienzos",
          body: "El verde habla de crecimiento, esperanza y suerte: una casa nueva, un negocio nuevo o un nuevo inicio. Un ramo de rosas verdes tan nuevo como el momento, envuelto a mano en Miami.",
        },
      ],
      closing: "Para otros tonos poco comunes mira {{0}}, todo el {{1}} o el catálogo completo de {{2}}.",
      links: [
        { anchor: "rosas amarillas", to: "/es/bouquets/rosas-amarillas" },
        { anchor: "ramo de rosas", to: "/es/bouquets" },
        { anchor: "rosas", to: "/es/bouquets" },
      ],
      altVariant: "Ramo de rosas verdes — Miami",
    },
  },

  // ───────────── C. /bouquets — Flower Bouquets / Ramos de Flores ─────────────
  bouquets: {
    en: {
      intro:
        "Rose bouquet delivery in Miami: luxury bouquets hand-tied in our atelier and delivered the same day when you order before 3 PM.",
      sections: [
        {
          h2: "Roses are our signature",
          body: "Every design in this collection is built around premium imported roses, in one color, two or three. You choose the size, up to 300 roses, and we arrange it by hand the day you order. We deliver up to 90 miles from our atelier, with the delivery cost calculated from the address. Prefer to pick it up? Pickup at our atelier is free.",
        },
        {
          h2: "Looking for other flowers?",
          body: "We also design custom bouquets that pair roses with sunflowers, lilies, tulips, gerberas, ranunculus, carnations, daisies, alstroemerias and baby's breath. They aren't in the online shop yet: message us on WhatsApp and we'll confirm availability and design it with you.",
        },
      ],
      closing: "Start with our {{0}}, explore the {{1}} or see the full {{2}} collection.",
      links: [
        { anchor: "red roses", to: "/bouquets/red-roses" },
        { anchor: "pink roses", to: "/bouquets/pink-roses" },
        { anchor: "rose bouquets Miami", to: "/bouquets" },
      ],
      altVariant: "Rose bouquets for same-day Miami delivery",
    },
    es: {
      intro:
        "Ramos de rosas a domicilio en Miami: ramos de lujo armados a mano en nuestro estudio y entregados el mismo día si pides antes de las 3 p. m.",
      sections: [
        {
          h2: "Las rosas son nuestra firma",
          body: "Cada diseño de esta colección nace de rosas importadas prémium, en un color, dos o tres. Tú eliges el tamaño, hasta 300 rosas, y lo armamos a mano el día de tu pedido. Entregamos hasta 90 millas de nuestro estudio, y el costo de la entrega se calcula según la dirección. ¿Prefieres recogerlo? La recogida en nuestro estudio es gratis.",
        },
        {
          h2: "¿Buscas otras flores?",
          body: "También diseñamos ramos personalizados que combinan rosas con girasoles, lirios, tulipanes, gérberas, ranúnculos, claveles, margaritas, astromelias y baby's breath. Aún no están en la tienda en línea: escríbenos por WhatsApp, te confirmamos disponibilidad y lo diseñamos contigo.",
        },
      ],
      closing: "Empieza por nuestras {{0}}, mira las {{1}} o todo el catálogo de {{2}}.",
      links: [
        { anchor: "rosas rojas", to: "/es/bouquets/rosas-rojas" },
        { anchor: "rosas rosadas", to: "/es/bouquets/rosas-rosadas" },
        { anchor: "ramos de rosas en Miami", to: "/es/bouquets" },
      ],
      altVariant: "Ramos de rosas a domicilio — Miami",
    },
  },

  // ───────────── D. Single-color filter ─────────────
  "single-color": {
    en: {
      intro:
        "Single color rose bouquets for those who love a clear, confident statement, hand-wrapped in Miami and delivered the same day before 3 PM.",
      sections: [
        {
          h2: "One color, all the intensity",
          body: "When every rose shares the same shade, the bouquet speaks with one voice: pure red in Scarlet Devotion, all white in Ivory Elegance, soft coral pink in Blush Petals or golden yellow in Golden Sunshine.",
        },
        {
          h2: "Classic or unexpected",
          body: "Choose a timeless tone or something rarer, like the black of Onyx Rose or the deep blue of Sapphire Dream, both dyed through the stem. You choose the size, up to 300 roses.",
        },
      ],
      closing: "Prefer more than one tone? See our {{0}}, the {{1}} or every {{2}}.",
      links: [
        { anchor: "two-tone roses bouquets", to: "/bouquets/bicolor" },
        { anchor: "mixed color roses", to: "/bouquets/mixed-color" },
        { anchor: "rose bouquet", to: "/bouquets" },
      ],
      altVariant: "Single color rose bouquet — Miami same-day",
    },
    es: {
      intro:
        "Ramos de rosas de un solo color para quien ama un mensaje claro y seguro, envueltos a mano en Miami y entregados el mismo día antes de las 3 p. m.",
      sections: [
        {
          h2: "Un color, toda la intensidad",
          body: "Cuando todas las rosas comparten el mismo tono, el ramo habla con una sola voz: rojo puro en Scarlet Devotion, todo blanco en Ivory Elegance, rosa coral suave en Blush Petals o amarillo dorado en Golden Sunshine.",
        },
        {
          h2: "Clásico o inesperado",
          body: "Elige un tono de siempre o algo más raro, como el negro de Onyx Rose o el azul profundo de Sapphire Dream, ambos teñidos por el tallo. Tú eliges el tamaño, hasta 300 rosas.",
        },
      ],
      closing: "¿Prefieres más de un tono? Mira nuestros {{0}}, las {{1}} o todos los {{2}}.",
      links: [
        { anchor: "ramos de rosas de dos colores", to: "/es/bouquets/bicolor" },
        { anchor: "rosas de colores", to: "/es/bouquets/mixed-color" },
        { anchor: "ramos de rosas", to: "/es/bouquets" },
      ],
      altVariant: "Ramo de rosas de un solo color — Miami",
    },
  },

  // ───────────── E. Mixed-color filter ─────────────
  "mixed-color": {
    en: {
      intro:
        "Mixed color roses bouquets in Miami, from two shades to many more, hand-tied and delivered the same day when you order before 3 PM.",
      sections: [
        {
          h2: "When one color isn't enough",
          body: "Our mixes blend roses like a painter blends a palette: white, pink and purple (Pastel Reverie), red, white and purple (Regal Romance) or yellow, red and purple (Fire & Gold). You choose the size, up to 300 roses (three-color designs start at 75).",
        },
        {
          h2: "As many colors as you like",
          body: "Our shop designs use two or three shades, but we can go much further: we add one shade for every 25 roses, so a 300-rose bouquet can bring together up to 12 colors. Want sunflowers, gerberas or other flowers too? Message us on WhatsApp and we'll design it with you and confirm the price.",
        },
      ],
      closing: "Looking for something simpler? Try a {{0}}, our {{1}} or all our {{2}}.",
      links: [
        { anchor: "single color rose bouquet", to: "/bouquets/single-color" },
        { anchor: "two-tone roses bouquets", to: "/bouquets/bicolor" },
        { anchor: "rose bouquets", to: "/bouquets" },
      ],
      altVariant: "Mixed color roses bouquet — Miami",
    },
    es: {
      intro:
        "Ramos de rosas de colores en Miami, de dos tonos a muchos más, armados a mano y entregados el mismo día si pides antes de las 3 p. m.",
      sections: [
        {
          h2: "Cuando un color no basta",
          body: "Nuestras mezclas combinan rosas como un pintor combina su paleta: blanco, rosado y morado (Pastel Reverie), rojo, blanco y morado (Regal Romance) o amarillo, rojo y morado (Fire & Gold). Tú eliges el tamaño, hasta 300 rosas (los de tres colores empiezan en 75).",
        },
        {
          h2: "Tantos colores como quieras",
          body: "Los diseños de la tienda llevan dos o tres tonos, pero podemos ir mucho más allá: sumamos un tono por cada 25 rosas, así que un ramo de 300 puede reunir hasta 12 colores. ¿Quieres también girasoles, gérberas u otras flores? Escríbenos por WhatsApp, lo diseñamos contigo y te confirmamos el precio.",
        },
      ],
      closing: "¿Buscas algo más sencillo? Prueba un {{0}}, nuestros {{1}} o todos los {{2}}.",
      links: [
        { anchor: "ramo de un solo color", to: "/es/bouquets/single-color" },
        { anchor: "ramos de dos colores", to: "/es/bouquets/bicolor" },
        { anchor: "ramos de rosas", to: "/es/bouquets" },
      ],
      altVariant: "Ramo de rosas de colores — Miami",
    },
  },

  // ───────────── F. Zodiac / Birth Flowers ─────────────
  zodiac: {
    en: {
      intro:
        "Every month — and every zodiac sign — has its own birth flower. Find your birth flower by month and send a meaningful arrangement, delivered same day in Miami.",
      sections: [
        {
          h2: "Birth flowers by month — what each one means",
          body: "The birth month flowers tradition assigns a specific bloom to each month (carnations for January, roses for June, marigolds for October…). It's an easy way to personalize a birthday gift with real meaning behind it.",
        },
        {
          h2: "Flower of zodiac signs — from Aries to Pisces",
          body: "Each zodiac sign gets its own flower too. A birth flower for sagittarius (carnations or narcissus depending on the source) is one of the most-requested in November and December — and the rest of the calendar follows the same logic.",
        },
      ],
      closing: "Personalize the gesture with our {{0}}, a classic {{1}} or every variety of {{2}}. You can also read our full guides to {{3}} and {{4}}.",
      links: [
        { anchor: "flower of zodiac signs", to: "/bouquets/purple-roses" },
        { anchor: "rose bouquet", to: "/bouquets" },
        { anchor: "roses", to: "/bouquets" },
        { anchor: "flowers by zodiac sign", to: "/flowers-by-zodiac-sign" },
        { anchor: "birth flowers by month", to: "/birth-flowers-by-month" },
      ],
      altVariant: "Birth flowers by month bouquet — Miami",
    },
    es: {
      // DATOS LIMITADOS — sin volumen real en ES, copy genérico.
      intro:
        "Cada signo del zodiaco tiene una flor asociada — un detalle con significado, entregado el mismo día en Miami.",
      sections: [
        {
          h2: "Flores y signos del zodiaco",
          body: "Asociamos una flor a cada signo para que el regalo tenga un significado personal. Todos los arreglos se preparan a mano el día del envío.",
        },
      ],
      closing: "Mira todo nuestro {{0}} o el catálogo completo de {{1}}.",
      links: [
        { anchor: "ramo de rosas", to: "/es/bouquets" },
        { anchor: "rosas", to: "/es/bouquets" },
      ],
      altVariant: "Flores del zodiaco — Miami",
    },
  },

  // ───────────── G. Mother's Day ─────────────
  "mothers-day": {
    en: {
      intro:
        "Make her day with Mother's Day flowers delivered to her door in Miami — fresh rose bouquets of 50 to 200 roses, hand-arranged for same-day delivery.",
      sections: [
        {
          h2: "Happy mothers day flowers, hand-arranged in Miami",
          body: "Happy mothers day flowers should arrive looking like they were cut that morning — because they were. Our mother's day flowers for delivery are prepared the same day they ship.",
        },
        {
          // Catalog = roses (48 rose fichas): no carnations/mums in the product
          // data, so the H2 talks about what Amorelia actually sells. "mothers day
          // roses delivery" = real keyword (6.6k, KEYWORD-RESEARCH-REAL.md).
          h2: "Mothers day roses delivery — 50 to 200 fresh roses",
          body: 'Our mothers day roses come as hand-tied bouquets of 50, 100, 150 or 200 stems, arranged the same morning they ship. Searching "flowers for mom on mother\'s day" the day before? We still deliver same-day in Miami.',
        },
      ],
      closing: "Pick a tender {{0}}, the full {{1}} or any variety of {{2}}.",
      links: [
        { anchor: "mothers day flowers delivery", to: "/bouquets/pink-roses" },
        { anchor: "flower bouquet", to: "/bouquets" },
        { anchor: "roses", to: "/bouquets" },
      ],
      altVariant: "Mother's Day flowers delivery in Miami",
    },
    es: {
      intro:
        "Sorpréndela con flores para mamá en su día — desde un ramo de flores para mamá hasta arreglos florales grandes, entregados el mismo día en Miami.",
      sections: [
        {
          h2: "Ramo de flores para mamá",
          body: "El ramo de flores para mamá es el regalo más pedido el Día de la Madre — clásico, seguro y siempre bien recibido. Lo preparamos a mano el mismo día del envío.",
        },
        {
          h2: "Arreglo de flores para mamá y arreglos florales para mamá grandes",
          body: "Cuando el detalle es central (mesa de comedor, recibidor) el arreglo de flores para mamá en formato grande gana presencia. Para regalos en oficina o cocina, los arreglos florales para mamá grandes mantienen el impacto sin perder elegancia.",
        },
      ],
      closing: "Empieza por nuestros {{0}}, mira todo el {{1}} o el catálogo completo de {{2}}.",
      links: [
        { anchor: "arreglos florales para el día de la madre", to: "/es/bouquets/rosas-rosadas" },
        { anchor: "ramo de flores", to: "/es/bouquets" },
        { anchor: "rosas", to: "/es/bouquets" },
      ],
      altVariant: "Flores para el Día de la Madre — Miami",
    },
  },

  // ───────────── H. Bicolor (two-tone roses) ─────────────
  bicolor: {
    en: {
      intro:
        "Two-tone roses bouquets, two colors that complete each other, hand-wrapped in Miami and delivered the same day before 3 PM.",
      sections: [
        {
          h2: "Two colors, one story",
          body: "A two color roses bouquet lets each shade say something different: red and white in Crimson & Ivory, red and hot pink in Midnight Amour, yellow and red in Golden Ardor, or black and white in Monochrome.",
        },
        {
          h2: "Contrast or harmony, you decide",
          body: "Pair opposites for drama or close tones for softness, like the light pink and white of Eternal Grace. You choose the size; each stem is cut and arranged the day you order.",
        },
      ],
      closing: "Want just one tone? See our {{0}}, the {{1}} or every {{2}}.",
      links: [
        { anchor: "red roses bouquet", to: "/bouquets/red-roses" },
        { anchor: "single color rose bouquets", to: "/bouquets/single-color" },
        { anchor: "rose bouquet", to: "/bouquets" },
      ],
      altVariant: "Bicolor red and white roses bouquet — Miami",
    },
    es: {
      intro:
        "Ramos de rosas de dos colores, dos tonos que se completan, envueltos a mano en Miami y entregados el mismo día antes de las 3 p. m.",
      sections: [
        {
          h2: "Dos colores, una historia",
          body: "Un ramo de rosas bicolor deja que cada tono diga algo distinto: rojo y blanco en Crimson & Ivory, rojo y fucsia en Midnight Amour, amarillo y rojo en Golden Ardor, o negro y blanco en Monochrome.",
        },
        {
          h2: "Contraste o armonía, tú decides",
          body: "Junta opuestos para dar drama o tonos cercanos para dar suavidad, como el rosa claro y blanco de Eternal Grace. Tú eliges el tamaño; cada tallo se corta y se arma el día de tu pedido.",
        },
      ],
      closing: "¿Quieres un solo tono? Mira nuestro {{0}}, los {{1}} o todos los {{2}}.",
      links: [
        { anchor: "ramo de rosas rojas", to: "/es/bouquets/rosas-rojas" },
        { anchor: "ramos de un solo color", to: "/es/bouquets/single-color" },
        { anchor: "ramos de rosas", to: "/es/bouquets" },
      ],
      altVariant: "Ramo de rosas bicolor — Miami",
    },
  },
};

/** Convenience: pick the right language block for a key. */
export const getLongTail = (key: string | undefined, lang: "en" | "es"): LongTailContent | undefined => {
  if (!key) return undefined;
  const entry = LONG_TAIL_SEO[key];
  return entry ? entry[lang] : undefined;
};