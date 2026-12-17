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
        "Fresh flower bouquets in Miami, delivered the same day — from a classic rose bouquet to a colorful mixed flower bouquet, hand-arranged for any occasion.",
      sections: [
        {
          h2: "Rose bouquet and bouquet with roses for every occasion",
          body: 'Most of our orders are still a rose bouquet — anniversaries, apologies, birthdays — but a bouquet with roses can be customized for almost anything: a single tone, a duo or a full bouquet of flowers red roses.',
        },
        {
          h2: "Flower bouquet near me, delivered the same day",
          body: 'When you search "flower bouquet near me" in Miami you usually need it within hours. Our cutoff is 3 PM and we ship same-day across Miami-Dade, including a mixed flower bouquet built on the spot if you want extra color.',
        },
      ],
      closing: "Pick a {{0}} for full color, a classic {{1}} or browse every variety of {{2}}.",
      links: [
        { anchor: "mixed flower bouquet", to: "/bouquets/mixed-color" },
        { anchor: "rose bouquet", to: "/bouquets/red-roses" },
        { anchor: "roses", to: "/bouquets" },
      ],
      altVariant: "Mixed flower bouquet for same-day Miami delivery",
    },
    es: {
      intro:
        "Ramos de flores en Miami con entrega el mismo día — desde un ramo de rosas clásico hasta ramos para cumpleaños o novia, hechos a mano.",
      sections: [
        {
          h2: "Ramo de rosas y ramos para ocasiones",
          body: "El ramo de rosas sigue siendo el regalo más pedido para aniversarios y cumpleaños. También preparamos ramos de flores para cumpleaños con paletas alegres y ramos de flores para novia con tallos largos y follaje seleccionado.",
        },
        {
          h2: "Mezclas: ramo de rosas buchon y combinaciones de temporada",
          body: "Si quieres algo más vistoso, el ramo de rosas buchon (buchón) usa rosa abierta de gran formato — un imán visual para fotos y momentos especiales.",
        },
      ],
      closing: "Empieza por un {{0}}, un {{1}} clásico o explora todas nuestras {{2}}.",
      links: [
        { anchor: "ramo de rosas con girasoles", to: "/es/bouquets/rosas-amarillas" },
        { anchor: "ramo de rosas", to: "/es/bouquets/rosas-rojas" },
        { anchor: "rosas", to: "/es/bouquets" },
      ],
      altVariant: "Ramo de flores mixto — Miami",
    },
  },

  // ───────────── D. Single-color filter ─────────────
  "single-color": {
    en: {
      intro:
        "Single-color roses make a clean, classic statement — a single rose, a dozen red roses or a full bunch in one color, delivered same day in Miami.",
      sections: [
        {
          h2: "Single rose, a dozen or a full bunch",
          body: 'A single rose is the most discreet gift in the shop; a dozen red roses is the classic anniversary order; and a full bunch of purple roses is the option when you want one bold color.',
        },
        {
          h2: 'Why "single roses near me" almost always means Miami same-day',
          body: "When customers search for single roses near me they expect a delivery slot today, not next week. Order before 3 PM and we cut, arrange and dispatch the same morning.",
        },
      ],
      closing: "Want more colors at once? Mix with our {{0}}, send a classic {{1}}, see the full {{2}} or every variety of {{3}}.",
      links: [
        { anchor: "single roses near me", to: "/bouquets/mixed-color" },
        { anchor: "red roses bouquet", to: "/bouquets/red-roses" },
        { anchor: "rose bouquet", to: "/bouquets" },
        { anchor: "roses", to: "/bouquets" },
      ],
      altVariant: "Single rose and dozen red roses — Miami same-day",
    },
    es: {
      // DATOS LIMITADOS — copy genérico, sin keywords inventadas.
      intro:
        "Rosas naturales en un solo color — clásicas, limpias y perfectas para regalos elegantes. Preparadas en Miami con entrega el mismo día.",
      sections: [
        {
          h2: "Rosas naturales en un solo tono",
          body: "Cuando el regalo tiene que ir al grano, una sola variedad de rosas naturales en color uniforme es la opción más segura. Cada tallo se selecciona el mismo día del envío.",
        },
      ],
      closing: "Para combinar tonos mira nuestras {{0}}, todo el {{1}} o el catálogo completo de {{2}}.",
      links: [
        { anchor: "rosas naturales", to: "/es/bouquets/rosas-rojas" },
        { anchor: "ramo de rosas", to: "/es/bouquets" },
        { anchor: "rosas", to: "/es/bouquets" },
      ],
      altVariant: "Rosas naturales un solo color — Miami",
    },
  },

  // ───────────── E. Mixed-color filter ─────────────
  "mixed-color": {
    en: {
      intro:
        "Can't decide on one color? A mixed bouquet of colorful flowers brings together the best of the season — hand-arranged in Miami, delivered same day.",
      sections: [
        {
          h2: "Mixed flower bouquet, built on the spot",
          body: "Every mixed flower bouquet is composed by hand — we don't pre-pack mixes. The result is a mixed bouquet of flowers with current-week varieties at peak freshness.",
        },
        {
          h2: "Colorful flowers, year-round in Miami",
          body: "Miami's climate lets us source colorful flowers throughout the year, so a mixed bouquet looks just as good in February as it does in July.",
        },
      ],
      closing: "Looking for a starting point? Try our {{0}}, the full {{1}} or every variety of {{2}}.",
      links: [
        { anchor: "mixed bouquet", to: "/bouquets/pink-roses" },
        { anchor: "flower bouquet", to: "/bouquets" },
        { anchor: "roses", to: "/bouquets" },
      ],
      altVariant: "Mixed bouquet of colorful flowers — Miami",
    },
    es: {
      // DATOS LIMITADOS — apoyado con sinónimos seguros, sin inventar keywords.
      intro:
        "Un ramo de flores de colores reúne lo mejor de la temporada — hecho a mano en Miami con entrega el mismo día.",
      sections: [
        {
          h2: "Ramo de flores de colores",
          body: "Cada ramo de flores de colores se monta a mano, sin mezclas pre-empaquetadas, usando las flores de colores que mejor están esa misma semana en el mercado.",
        },
      ],
      closing: "Para empezar mira nuestro {{0}} o el catálogo completo de {{1}}.",
      links: [
        { anchor: "ramo de flores de colores", to: "/es/bouquets" },
        { anchor: "rosas", to: "/es/bouquets" },
      ],
      altVariant: "Ramo de flores de colores — Miami",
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
        "Two-tone bicolor roses make a bold, eye-catching gift — our bicolor rose bouquets blend two colors in one arrangement, hand-arranged in Miami for same-day delivery.",
      sections: [
        {
          h2: "Bicolor roses — two-tone roses bouquet, built by hand",
          body: "Every bicolor rose bouquet pairs two complementary cultivars in the same arrangement — a two-tone roses bouquet that reads cleaner in photos and on camera than a generic mixed bunch. We compose every bicolor on the morning of the delivery.",
        },
        {
          h2: "Red and white roses bouquet and other two color roses combinations",
          body: "The classic red and white roses bouquet is our most-requested two color roses combo for anniversaries and romantic dinners. We also build bicolor pairings with pink, yellow and purple cultivars when the brief is less traditional.",
        },
      ],
      closing: "Prefer a single tone? Try our {{0}}, our classic {{1}}, browse the full {{2}} or every variety of {{3}}.",
      links: [
        { anchor: "red and white roses", to: "/bouquets/white-roses" },
        { anchor: "red roses bouquet", to: "/bouquets/red-roses" },
        { anchor: "rose bouquet", to: "/bouquets" },
        { anchor: "roses", to: "/bouquets" },
      ],
      altVariant: "Bicolor red and white roses bouquet — Miami",
    },
    es: {
      intro:
        "Las rosas bicolor combinan dos colores en un mismo ramo — un regalo que llama la atención, hecho a mano en Miami con entrega el mismo día.",
      sections: [
        {
          h2: "Rosas bicolor — ramo de rosas de dos colores",
          body: "Cada ramo de rosas de dos colores se monta a mano con cultivos complementarios para que el contraste se lea limpio en foto y en mano. Preparamos las rosas bicolor el mismo día del envío.",
        },
        {
          h2: "Ramo de rosas blancas y rojas y otras combinaciones bicolor",
          body: "El ramo de rosas blancas y rojas sigue siendo la combinación bicolor más pedida para aniversarios. También combinamos rosa con amarillo, blanco con morado y otras parejas según la ocasión.",
        },
      ],
      closing: "Si prefieres un solo tono prueba nuestras {{0}}, mira todo el {{1}} o el catálogo completo de {{2}}.",
      links: [
        { anchor: "rosas rojas", to: "/es/bouquets/rosas-rojas" },
        { anchor: "ramo de rosas", to: "/es/bouquets" },
        { anchor: "rosas", to: "/es/bouquets" },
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