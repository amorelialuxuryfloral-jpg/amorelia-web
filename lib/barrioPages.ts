/**
 * Barrio (neighborhood) delivery pages — 20 areas approved by Diego on
 * 2026-12-03 (web_amorelia/barrios/). Each page is written for its own area:
 * real driving distance from the atelier (measured with the site's own
 * calculator on 2026-12-03), public landmarks, bouquets that exist in the
 * Shopify catalog, and FAQs specific to the area. No invented reviews,
 * clients or promises.
 *
 * Delivery price is NEVER hardcoded: it is computed from `miles` with
 * calculateDeliveryCost(), so a tariff change updates every page.
 * Tokens in copy: {miles} and {price}.
 */

export interface BarrioCopy {
  seoTitle: string;
  seoDescription: string;
  h1: string;
  intro: string;
  /** Extra sentence(s) after the standard price/timing line. */
  deliveryNote: string;
  bouquetsTitle: string;
  occasionsTitle: string;
  occasions: string;
  faqs: { q: string; a: string }[];
}

export interface BarrioPage {
  /** EN path segment: /<slug> */
  slug: string;
  /** ES path segment: /es/<slugEs> */
  slugEs: string;
  name: string;
  miles: number;
  /** Shopify handles of catalog bouquets (must exist in BOUQUET_SLUGS). */
  bouquets: string[];
  /** COLOR_COLLECTIONS color keys for "browse by color". */
  colors: string[];
  /** Slugs (EN) of nearby barrio pages. */
  nearby: string[];
  /** Room decoration is offered here (zones confirmed by Diego, CLAUDE.md). */
  roomDecor?: boolean;
  en: BarrioCopy;
  es: BarrioCopy;
}

export const BARRIO_PAGES: BarrioPage[] = [
  // ───────────────────────────── Doral (5 mi) ─────────────────────────────
  {
    slug: "flower-delivery-doral",
    roomDecor: true,
    slugEs: "flores-a-domicilio-doral",
    name: "Doral",
    miles: 5,
    bouquets: ["golden-ardor", "crimson-and-ivory", "fuchsia-glow"],
    colors: ["red", "yellow", "pink"],
    nearby: ["flower-delivery-hialeah", "flower-delivery-coral-gables", "flower-delivery-kendall", "flower-delivery-weston"],
    en: {
      seoTitle: "Flower Delivery Doral | Same-Day Rose Bouquets – Amorelia",
      seoDescription: "Our atelier is just {miles} miles from Doral, so your roses arrive fresh and fast. Same-day delivery before 3 PM from about {price}, or free pickup.",
      h1: "Rose Bouquet Delivery in Doral",
      intro: "Doral is practically our neighborhood: our atelier on NW 12th St is only a few minutes away. That means your bouquet spends less time on the road and more time looking beautiful — whether it is going to an office near the airport, a home in one of Doral's gated communities or a dinner at Downtown Doral.",
      deliveryNote: "Because we are so close, Doral is one of our fastest deliveries. And if you are nearby, you can pick it up yourself in minutes — store pickup is free.",
      bouquetsTitle: "Bouquets Doral loves",
      occasionsTitle: "Celebrations in Doral",
      occasions: "Office birthdays, a surprise for a coworker, an anniversary at home or a big family celebration — Doral never runs out of reasons. Choose your size (up to 300 roses) and add a handwritten note, butterflies or balloons.",
      faqs: [
        { q: "Can you deliver flowers to an office in Doral?", a: "Yes. Many of our Doral orders go to offices and warehouses. Add the company name, the recipient and a phone number so reception can deliver it." },
        { q: "How much is flower delivery in Doral?", a: "From about {price}, depending on the exact address. Since our atelier is in the area, store pickup is also a quick, free option." },
        { q: "How fast can I get roses delivered in Doral?", a: "Order before 3 PM, Monday to Saturday, for same-day delivery. Every bouquet is made to order, so allow at least 2 hours of preparation." },
      ],
    },
    es: {
      seoTitle: "Flores a domicilio en Doral | Ramos de rosas el mismo día",
      seoDescription: "Nuestro estudio está a solo {miles} millas de Doral: tus rosas llegan frescas y rápido. Entrega el mismo día antes de las 3 PM desde aprox. {price}, o recogida gratis.",
      h1: "Ramos de rosas a domicilio en Doral",
      intro: "Doral es prácticamente nuestro barrio: nuestro estudio en la NW 12th St está a pocos minutos. Eso significa que tu ramo pasa menos tiempo en la carretera y llega más bonito, ya sea a una oficina cerca del aeropuerto, a una casa en una de las urbanizaciones cerradas de Doral o a una cena en Downtown Doral.",
      deliveryNote: "Como estamos tan cerca, Doral es de nuestras entregas más rápidas. Y si estás por la zona, puedes recogerlo tú mismo en minutos: la recogida en tienda es gratis.",
      bouquetsTitle: "Los ramos favoritos en Doral",
      occasionsTitle: "Celebraciones en Doral",
      occasions: "Cumpleaños en la oficina, una sorpresa para un compañero de trabajo, un aniversario en casa o una gran celebración familiar: en Doral nunca faltan motivos. Elige el tamaño (hasta 300 rosas) y añade una nota escrita a mano, mariposas o globos.",
      faqs: [
        { q: "¿Entregan flores en oficinas de Doral?", a: "Sí. Muchos de nuestros pedidos en Doral van a oficinas y almacenes. Indica el nombre de la empresa, el de la persona y un teléfono para que la recepción lo entregue." },
        { q: "¿Cuánto cuesta la entrega de flores en Doral?", a: "Desde aprox. {price}, según la dirección exacta. Como nuestro estudio está en la zona, la recogida en tienda también es una opción rápida y gratis." },
        { q: "¿Qué tan rápido llegan las rosas en Doral?", a: "Pide antes de las 3 PM, de lunes a sábado, para recibirlas el mismo día. Cada ramo se prepara por encargo, así que cuenta con al menos 2 horas de preparación." },
      ],
    },
  },

  // ───────────────────────────── Hialeah (6 mi) ───────────────────────────
  {
    slug: "flower-delivery-hialeah",
    roomDecor: true,
    slugEs: "flores-a-domicilio-hialeah",
    name: "Hialeah",
    miles: 6,
    bouquets: ["scarlet-devotion", "timeless-romance", "golden-sunshine"],
    colors: ["red", "pink", "yellow"],
    nearby: ["flower-delivery-doral", "flower-delivery-north-miami", "flower-delivery-downtown-miami", "flower-delivery-coral-gables"],
    en: {
      seoTitle: "Flower Delivery Hialeah | Rose Bouquets Same Day – Amorelia",
      seoDescription: "Rose bouquets delivered in Hialeah, just {miles} miles from our Miami atelier. Order before 3 PM for same-day delivery; from about {price}.",
      h1: "Flower Delivery in Hialeah",
      intro: "In Hialeah, celebrations are a family affair — from Palm Avenue to the streets around historic Hialeah Park, the city of the flamingos knows how to throw a party. Our atelier sits right next door, so we can get your roses to Mom, to your partner or to the quinceañera of the year the same day.",
      deliveryNote: "Hialeah is one of the closest areas to our atelier, which keeps delivery quick and affordable.",
      bouquetsTitle: "Classic bouquets for Hialeah",
      occasionsTitle: "Reasons to send roses in Hialeah",
      occasions: "Mother's Day, quinceañeras, birthdays with the whole family or a simple \"te quiero\": when the occasion is big, the bouquet should be too. Choose your size (up to 300 roses), natural or with glitter, and add a teddy bear or balloons.",
      faqs: [
        { q: "Do you deliver for quinceañeras in Hialeah?", a: "Yes. A large bouquet makes a beautiful gift for the quinceañera. Tell us the time of the celebration in the notes and order a day ahead for big sizes." },
        { q: "How much does flower delivery to Hialeah cost?", a: "From about {price}, depending on the exact address. You see the final price before paying, and store pickup is free." },
        { q: "Can I write the card message in Spanish?", a: "Of course. Write your message exactly as you want it in the note, in Spanish or English, and we hand-write it on the card." },
      ],
    },
    es: {
      seoTitle: "Flores a domicilio en Hialeah | Ramos de rosas el mismo día",
      seoDescription: "Ramos de rosas a domicilio en Hialeah, a solo {miles} millas de nuestro estudio en Miami. Pide antes de las 3 PM y llega el mismo día; desde aprox. {price}.",
      h1: "Flores a domicilio en Hialeah",
      intro: "En Hialeah las celebraciones son cosa de familia: desde la Palm Avenue hasta las calles alrededor del histórico Hialeah Park, la ciudad de los flamencos sabe festejar. Nuestro estudio está justo al lado, así que podemos llevarle tus rosas a mamá, a tu pareja o a la quinceañera del año el mismo día.",
      deliveryNote: "Hialeah es de las zonas más cercanas a nuestro estudio, por eso la entrega es rápida y económica.",
      bouquetsTitle: "Ramos clásicos para Hialeah",
      occasionsTitle: "Motivos para regalar rosas en Hialeah",
      occasions: "El Día de las Madres, los quince, un cumpleaños con toda la familia o un simple «te quiero»: cuando la ocasión es grande, el ramo también. Elige el tamaño (hasta 300 rosas), naturales o con brillo, y añade un oso de peluche o globos.",
      faqs: [
        { q: "¿Hacen ramos para quinceañeras en Hialeah?", a: "Sí. Un ramo grande es un regalo precioso para la quinceañera. Indica la hora de la fiesta en las notas y, para tamaños grandes, pide con un día de antelación." },
        { q: "¿Cuánto cuesta la entrega de flores en Hialeah?", a: "Desde aprox. {price}, según la dirección exacta. Ves el precio final antes de pagar, y la recogida en tienda es gratis." },
        { q: "¿Puedo escribir la tarjeta en español?", a: "Claro. Escribe el mensaje tal como lo quieres en la nota, en español o en inglés, y lo pasamos a mano a la tarjeta." },
      ],
    },
  },

  // ───────────────────────────── Brickell (11 mi) ─────────────────────────
  {
    slug: "flower-delivery-brickell",
    roomDecor: true,
    slugEs: "flores-a-domicilio-brickell",
    name: "Brickell",
    miles: 11,
    bouquets: ["timeless-romance", "golden-ardor", "crimson-and-ivory"],
    colors: ["red", "white", "pink"],
    nearby: ["flower-delivery-downtown-miami", "flower-delivery-coconut-grove", "flower-delivery-wynwood", "flower-delivery-key-biscayne"],
    en: {
      seoTitle: "Flower Delivery Brickell | Same-Day Rose Bouquets – Amorelia",
      seoDescription: "Same-day rose delivery in Brickell from our Miami atelier, {miles} miles away. Order before 3 PM; delivery from about {price}. Hand-tied luxury bouquets.",
      h1: "Rose Bouquet Delivery in Brickell",
      intro: "Brickell moves fast, and a bouquet of fresh roses is one of the few gifts that still makes people stop. We hand-tie every arrangement to order in our Miami atelier and deliver to Brickell the same day, whether it is going to a tower on Brickell Avenue, an apartment on Brickell Key or a table at Mary Brickell Village.",
      deliveryNote: "For residential towers and offices, add the building name, the unit or floor and a phone number so the front desk can receive it.",
      bouquetsTitle: "Bouquets our clients choose for Brickell",
      occasionsTitle: "For every occasion",
      occasions: "Birthdays at the office, a congratulations on a new apartment, an anniversary dinner or a simple \"thinking of you\": choose your size (up to 300 roses), in natural, painted or glitter finishes, and add a handwritten note.",
      faqs: [
        { q: "Can you deliver to an office or a residential tower in Brickell?", a: "Yes. Add the building name, the unit or floor and a phone number in the delivery notes so the bouquet reaches the right person." },
        { q: "How much is flower delivery to Brickell?", a: "From about {price}, depending on the exact address. You see the final price before paying." },
        { q: "What is the cutoff for same-day delivery in Brickell?", a: "Orders placed before 3 PM Miami time, Monday to Saturday. We are closed on Sundays." },
      ],
    },
    es: {
      seoTitle: "Flores a domicilio en Brickell | Ramos de rosas el mismo día",
      seoDescription: "Ramos de rosas a domicilio en Brickell el mismo día, desde nuestro estudio en Miami a {miles} millas. Pide antes de las 3 PM; entrega desde aprox. {price}.",
      h1: "Ramos de rosas a domicilio en Brickell",
      intro: "En Brickell todo va rápido, y un ramo de rosas frescas es de los pocos regalos que todavía hacen que alguien se detenga. Armamos cada ramo a mano y por encargo en nuestro estudio de Miami, y lo entregamos en Brickell el mismo día: en una torre de Brickell Avenue, en un apartamento de Brickell Key o en una mesa de Mary Brickell Village.",
      deliveryNote: "Para torres residenciales y oficinas, indica el nombre del edificio, el apartamento o piso y un teléfono para que la recepción lo reciba.",
      bouquetsTitle: "Ramos que más se eligen para Brickell",
      occasionsTitle: "Para cada ocasión",
      occasions: "Un cumpleaños en la oficina, una felicitación por el apartamento nuevo, una cena de aniversario o un simple «pienso en ti»: elige el tamaño (hasta 300 rosas), con acabado natural, pintado o con brillo, y añade una nota escrita a mano.",
      faqs: [
        { q: "¿Entregan en oficinas y torres residenciales de Brickell?", a: "Sí. Escribe en las notas el nombre del edificio, el apartamento o piso y un teléfono para que el ramo llegue a la persona correcta." },
        { q: "¿Cuánto cuesta la entrega de flores en Brickell?", a: "Desde aprox. {price}, según la dirección exacta. Ves el precio final antes de pagar." },
        { q: "¿Hasta qué hora se puede pedir para el mismo día en Brickell?", a: "Hasta las 3 PM, hora de Miami, de lunes a sábado. Los domingos cerramos." },
      ],
    },
  },

  // ───────────────────────────── Miami Beach (14 mi) ──────────────────────
  {
    slug: "flower-delivery-miami-beach",
    roomDecor: true,
    slugEs: "flores-a-domicilio-miami-beach",
    name: "Miami Beach",
    miles: 14,
    bouquets: ["azure-tide", "fuchsia-glow", "ivory-elegance"],
    colors: ["white", "blue", "pink"],
    nearby: ["flower-delivery-sunny-isles-beach", "flower-delivery-wynwood", "flower-delivery-downtown-miami", "flower-delivery-north-miami"],
    en: {
      seoTitle: "Flower Delivery Miami Beach | Roses to Hotels & Homes – Amorelia",
      seoDescription: "Rose bouquets delivered across Miami Beach — South Beach, Mid-Beach and North Beach. Same-day before 3 PM; from about {price}.",
      h1: "Rose Delivery in Miami Beach",
      intro: "From the Art Deco hotels of Ocean Drive to the shops of Lincoln Road and the quieter streets of Mid-Beach and North Beach, Miami Beach is where people come to celebrate. We cross the causeway with your bouquet hand-tied in our Miami atelier, ready for a hotel room, a beachfront condo or a family home.",
      deliveryNote: "Sending roses to a hotel? Add the hotel name, the guest's full name as on the reservation and the room number if you have it.",
      bouquetsTitle: "Bouquets with a beach mood",
      occasionsTitle: "Celebrating on the Beach",
      occasions: "Birthdays on vacation, honeymoons, anniversaries, a romantic surprise in a hotel room or a welcome for family visiting for the holidays. Choose your size (up to 300 roses) and add balloons or a handwritten note.",
      faqs: [
        { q: "Can you deliver roses to a hotel in Miami Beach?", a: "Yes. Include the hotel name, the guest's name as it appears on the reservation and a phone number; the front desk usually receives it for the guest." },
        { q: "How much is flower delivery to Miami Beach?", a: "From about {price}, depending on whether the address is in South Beach, Mid-Beach or North Beach. You see the exact price before paying." },
        { q: "Do you deliver to South Beach the same day?", a: "Yes, for orders placed before 3 PM Miami time, Monday to Saturday." },
      ],
    },
    es: {
      seoTitle: "Flores a domicilio en Miami Beach | Rosas a hoteles y casas",
      seoDescription: "Ramos de rosas a domicilio en todo Miami Beach: South Beach, Mid-Beach y North Beach. El mismo día si pides antes de las 3 PM; desde aprox. {price}.",
      h1: "Ramos de rosas a domicilio en Miami Beach",
      intro: "Desde los hoteles Art Decó de Ocean Drive hasta las tiendas de Lincoln Road y las calles más tranquilas de Mid-Beach y North Beach, Miami Beach es donde la gente viene a celebrar. Cruzamos el puente con tu ramo armado a mano en nuestro estudio de Miami, listo para una habitación de hotel, un condominio frente al mar o una casa de familia.",
      deliveryNote: "¿Envías rosas a un hotel? Indica el nombre del hotel, el nombre completo del huésped tal como está en la reserva y el número de habitación si lo tienes.",
      bouquetsTitle: "Ramos con aire de playa",
      occasionsTitle: "Celebrar en la playa",
      occasions: "Cumpleaños de vacaciones, lunas de miel, aniversarios, una sorpresa romántica en la habitación del hotel o la bienvenida a la familia que viene en las fiestas. Elige el tamaño (hasta 300 rosas) y añade globos o una nota escrita a mano.",
      faqs: [
        { q: "¿Entregan rosas en hoteles de Miami Beach?", a: "Sí. Indica el nombre del hotel, el del huésped tal como aparece en la reserva y un teléfono; normalmente la recepción lo recibe para el huésped." },
        { q: "¿Cuánto cuesta la entrega de flores en Miami Beach?", a: "Desde aprox. {price}, según si la dirección está en South Beach, Mid-Beach o North Beach. Ves el precio exacto antes de pagar." },
        { q: "¿Entregan en South Beach el mismo día?", a: "Sí, si pides antes de las 3 PM, hora de Miami, de lunes a sábado." },
      ],
    },
  },

  // ───────────────────────────── Coral Gables (7 mi) ──────────────────────
  {
    slug: "flower-delivery-coral-gables",
    roomDecor: true,
    slugEs: "flores-a-domicilio-coral-gables",
    name: "Coral Gables",
    miles: 7,
    bouquets: ["ivory-elegance", "timeless-romance", "crimson-and-ivory"],
    colors: ["white", "pink", "red"],
    nearby: ["flower-delivery-coconut-grove", "flower-delivery-pinecrest", "flower-delivery-doral", "flower-delivery-kendall"],
    en: {
      seoTitle: "Flower Delivery Coral Gables | Elegant Rose Bouquets – Amorelia",
      seoDescription: "Elegant rose bouquets delivered in Coral Gables, {miles} miles from our atelier. Same-day before 3 PM; delivery from about {price}.",
      h1: "Elegant Rose Delivery in Coral Gables",
      intro: "Coral Gables was built to be beautiful — Mediterranean-style homes, banyan-lined streets, the Biltmore and the shops of Miracle Mile. Here, a bouquet should feel just as refined. We hand-tie long-stem roses in our nearby atelier and deliver them across The City Beautiful the same day.",
      deliveryNote: "Coral Gables is close to our atelier, so delivery stays at our base rate for most addresses.",
      bouquetsTitle: "Refined bouquets for Coral Gables",
      occasionsTitle: "Moments in The City Beautiful",
      occasions: "Graduations at the University of Miami, anniversaries, dinner on Miracle Mile, a new baby or a thank-you that deserves more than a card. Choose your size (up to 300 roses) and add a handwritten note.",
      faqs: [
        { q: "Can you deliver to the University of Miami area?", a: "Yes. For a dorm or campus building, add the recipient's full name, the building and a phone number; for graduations, tell us the time in the notes." },
        { q: "How much is flower delivery in Coral Gables?", a: "From about {price} for most addresses. You see the exact price before paying." },
        { q: "Which bouquet is best for a classic, elegant gift?", a: "White roses like Ivory Elegance, or red and white like Crimson & Ivory, are timeless choices. You can choose your size (up to 300 roses)." },
      ],
    },
    es: {
      seoTitle: "Flores a domicilio en Coral Gables | Ramos de rosas elegantes",
      seoDescription: "Ramos de rosas elegantes a domicilio en Coral Gables, a {miles} millas de nuestro estudio. El mismo día antes de las 3 PM; entrega desde aprox. {price}.",
      h1: "Ramos de rosas elegantes en Coral Gables",
      intro: "Coral Gables se construyó para ser bonita: casas de estilo mediterráneo, calles con banianos, el Biltmore y las tiendas de Miracle Mile. Aquí un ramo tiene que estar a la altura. Armamos a mano rosas de tallo largo en nuestro estudio cercano y las entregamos en toda «The City Beautiful» el mismo día.",
      deliveryNote: "Coral Gables está cerca de nuestro estudio, así que en la mayoría de las direcciones la entrega se queda en la tarifa base.",
      bouquetsTitle: "Ramos refinados para Coral Gables",
      occasionsTitle: "Momentos en The City Beautiful",
      occasions: "Graduaciones en la Universidad de Miami, aniversarios, una cena en Miracle Mile, un bebé que llega o un agradecimiento que merece más que una tarjeta. Elige el tamaño (hasta 300 rosas) y añade una nota escrita a mano.",
      faqs: [
        { q: "¿Entregan en la zona de la Universidad de Miami?", a: "Sí. Para una residencia o un edificio del campus, indica el nombre completo, el edificio y un teléfono; para graduaciones, escribe la hora en las notas." },
        { q: "¿Cuánto cuesta la entrega de flores en Coral Gables?", a: "Desde aprox. {price} en la mayoría de las direcciones. Ves el precio exacto antes de pagar." },
        { q: "¿Qué ramo es mejor para un regalo clásico y elegante?", a: "Las rosas blancas, como Ivory Elegance, o rojas y blancas, como Crimson & Ivory, nunca fallan. Puedes elegir el tamaño (hasta 300 rosas)." },
      ],
    },
  },

  // ───────────────────────────── Kendall (12 mi) ──────────────────────────
  {
    slug: "flower-delivery-kendall",
    roomDecor: true,
    slugEs: "flores-a-domicilio-kendall",
    name: "Kendall",
    miles: 12,
    bouquets: ["aurora-blush", "golden-sunshine", "scarlet-devotion"],
    colors: ["pink", "yellow", "red"],
    nearby: ["flower-delivery-pinecrest", "flower-delivery-coral-gables", "flower-delivery-homestead", "flower-delivery-doral"],
    en: {
      seoTitle: "Flower Delivery Kendall FL | Same-Day Roses – Amorelia",
      seoDescription: "Same-day rose bouquets delivered across Kendall, about {miles} miles from our Miami atelier. Order before 3 PM; delivery from about {price}.",
      h1: "Same-Day Flower Delivery in Kendall",
      intro: "Kendall is one of Miami's biggest family neighborhoods, stretching from Dadeland west along Kendall Drive to quiet residential streets and townhome communities. Wherever your person lives, we hand-tie the roses in our Miami atelier and bring them to the door the same day.",
      deliveryNote: "Kendall is large, so the exact price depends on how far west the address is — you see it as soon as you enter it.",
      bouquetsTitle: "Family favorites in Kendall",
      occasionsTitle: "Why Kendall sends roses",
      occasions: "Birthdays, Mother's Day, a graduation, a get-well wish or a \"sorry I missed dinner\". Choose your size (up to 300 roses) and add a teddy bear for an extra hug.",
      faqs: [
        { q: "Do you deliver to West Kendall?", a: "Yes, to all of Kendall, from Dadeland to West Kendall. Farther addresses cost a little more per mile; the exact price appears before you pay." },
        { q: "How much is flower delivery in Kendall?", a: "From about {price}, depending on the exact address." },
        { q: "Can I add a teddy bear or balloons to a Kendall delivery?", a: "Yes. On every bouquet you can add a teddy bear, helium balloons, butterflies or a handwritten note before ordering." },
      ],
    },
    es: {
      seoTitle: "Flores a domicilio en Kendall FL | Rosas el mismo día",
      seoDescription: "Ramos de rosas a domicilio el mismo día en todo Kendall, a unas {miles} millas de nuestro estudio en Miami. Pide antes de las 3 PM; desde aprox. {price}.",
      h1: "Flores a domicilio el mismo día en Kendall",
      intro: "Kendall es uno de los barrios familiares más grandes de Miami: va desde Dadeland hacia el oeste por Kendall Drive hasta calles residenciales tranquilas y comunidades de townhouses. Viva donde viva esa persona, armamos las rosas a mano en nuestro estudio de Miami y las llevamos hasta su puerta el mismo día.",
      deliveryNote: "Kendall es grande, así que el precio exacto depende de qué tan al oeste esté la dirección; lo ves en cuanto la escribes.",
      bouquetsTitle: "Los favoritos de las familias de Kendall",
      occasionsTitle: "Por qué se regalan rosas en Kendall",
      occasions: "Cumpleaños, el Día de las Madres, una graduación, un deseo de pronta recuperación o un «perdón por faltar a la cena». Elige el tamaño (hasta 300 rosas) y añade un oso de peluche para un abrazo extra.",
      faqs: [
        { q: "¿Entregan en West Kendall?", a: "Sí, en todo Kendall, desde Dadeland hasta West Kendall. Las direcciones más lejanas cuestan un poco más por milla; el precio exacto aparece antes de pagar." },
        { q: "¿Cuánto cuesta la entrega de flores en Kendall?", a: "Desde aprox. {price}, según la dirección exacta." },
        { q: "¿Puedo añadir un oso de peluche o globos en Kendall?", a: "Sí. En cada ramo puedes añadir un oso de peluche, globos de helio, mariposas o una nota escrita a mano antes de pedir." },
      ],
    },
  },

  // ───────────────────────────── Aventura (24 mi) ─────────────────────────
  {
    slug: "flower-delivery-aventura",
    roomDecor: true,
    slugEs: "flores-a-domicilio-aventura",
    name: "Aventura",
    miles: 24,
    bouquets: ["noir-romance", "ivory-elegance", "violet-majesty"],
    colors: ["red", "white", "purple"],
    nearby: ["flower-delivery-sunny-isles-beach", "flower-delivery-hallandale-beach", "flower-delivery-north-miami", "flower-delivery-hollywood"],
    en: {
      seoTitle: "Flower Delivery Aventura | Luxury Rose Bouquets – Amorelia",
      seoDescription: "Luxury rose bouquets delivered in Aventura, about {miles} miles from our atelier. Same-day before 3 PM; delivery from about {price}.",
      h1: "Luxury Rose Delivery in Aventura",
      intro: "Aventura has a taste for the finer things — the shops of Aventura Mall, the towers of Turnberry and elegant condos along the Intracoastal. Our hand-tied rose bouquets fit right in: generous, carefully wrapped and delivered the same day from our Miami atelier.",
      deliveryNote: "For condos, include the tower name, unit number and a phone number so the concierge can receive your bouquet.",
      bouquetsTitle: "Statement bouquets for Aventura",
      occasionsTitle: "Occasions in Aventura",
      occasions: "Anniversaries, birthdays, a celebration dinner, a thank-you for a host or a romantic \"just because\". Choose your size (up to 300 roses), with natural, painted or glitter finishes.",
      faqs: [
        { q: "Do you deliver to condos and towers in Aventura?", a: "Yes. Add the building, unit and a contact number; if the recipient is out, the concierge can usually hold the bouquet." },
        { q: "How much is flower delivery to Aventura?", a: "From about {price}, depending on the exact address. You see the final price before paying." },
        { q: "Can I order a very large bouquet for Aventura?", a: "Yes, up to 300 roses. For the largest sizes, ordering a day ahead gives us the most time to prepare it." },
      ],
    },
    es: {
      seoTitle: "Flores a domicilio en Aventura | Ramos de rosas de lujo",
      seoDescription: "Ramos de rosas de lujo a domicilio en Aventura, a unas {miles} millas de nuestro estudio. El mismo día antes de las 3 PM; entrega desde aprox. {price}.",
      h1: "Ramos de rosas de lujo en Aventura",
      intro: "Aventura tiene buen gusto: las tiendas de Aventura Mall, las torres de Turnberry y los condominios elegantes a orillas del Intracoastal. Nuestros ramos armados a mano encajan perfecto: generosos, bien envueltos y entregados el mismo día desde nuestro estudio de Miami.",
      deliveryNote: "Para condominios, indica el nombre de la torre, el número de apartamento y un teléfono para que el conserje reciba tu ramo.",
      bouquetsTitle: "Ramos que impresionan en Aventura",
      occasionsTitle: "Ocasiones en Aventura",
      occasions: "Aniversarios, cumpleaños, una cena de celebración, un agradecimiento para un anfitrión o un romántico «porque sí». Elige el tamaño (hasta 300 rosas), con acabado natural, pintado o con brillo.",
      faqs: [
        { q: "¿Entregan en condominios y torres de Aventura?", a: "Sí. Indica el edificio, el apartamento y un teléfono; si la persona no está, normalmente el conserje guarda el ramo." },
        { q: "¿Cuánto cuesta la entrega de flores en Aventura?", a: "Desde aprox. {price}, según la dirección exacta. Ves el precio final antes de pagar." },
        { q: "¿Puedo pedir un ramo muy grande para Aventura?", a: "Sí, hasta 300 rosas. Para los tamaños más grandes, pedir con un día de antelación nos da más tiempo para prepararlo." },
      ],
    },
  },

  // ───────────────────────────── Coconut Grove (9 mi) ─────────────────────
  {
    slug: "flower-delivery-coconut-grove",
    roomDecor: true,
    slugEs: "flores-a-domicilio-coconut-grove",
    name: "Coconut Grove",
    miles: 9,
    bouquets: ["citrus-bloom", "sunkissed", "aurora-blush"],
    colors: ["orange", "white", "pink"],
    nearby: ["flower-delivery-coral-gables", "flower-delivery-brickell", "flower-delivery-key-biscayne", "flower-delivery-pinecrest"],
    en: {
      seoTitle: "Flower Delivery Coconut Grove | Rose Bouquets – Amorelia",
      seoDescription: "Rose bouquets delivered in Coconut Grove, {miles} miles from our Miami atelier. Same-day before 3 PM; delivery from about {price}.",
      h1: "Flower Delivery in Coconut Grove",
      intro: "Coconut Grove is Miami's oldest neighborhood and still its greenest — banyan trees over the streets, sailboats at Dinner Key, the gardens of Vizcaya and the cafés around CocoWalk. Our bouquets bring a little of that warmth indoors, hand-tied in our atelier and delivered the same day.",
      deliveryNote: "Coconut Grove sits within our base delivery zone, so most addresses pay our standard rate.",
      bouquetsTitle: "Warm, natural bouquets for the Grove",
      occasionsTitle: "Grove moments",
      occasions: "A birthday brunch, a new home under the banyans, an anniversary by the bay or a thank-you for a great neighbor. Choose your size (up to 300 roses), wrapped in natural kraft or soft peach paper.",
      faqs: [
        { q: "How much is flower delivery to Coconut Grove?", a: "From about {price} for most addresses, since the Grove is close to our atelier." },
        { q: "Do you deliver to homes on private or gated streets in the Grove?", a: "Yes. Add the gate code or any access instructions and a phone number in the delivery notes." },
        { q: "Which bouquet suits a relaxed, natural style?", a: "Citrus Bloom, in natural kraft paper, or Sunkissed, in white and orange, have that warm Grove feeling." },
      ],
    },
    es: {
      seoTitle: "Flores a domicilio en Coconut Grove | Ramos de rosas",
      seoDescription: "Ramos de rosas a domicilio en Coconut Grove, a {miles} millas de nuestro estudio en Miami. El mismo día antes de las 3 PM; entrega desde aprox. {price}.",
      h1: "Flores a domicilio en Coconut Grove",
      intro: "Coconut Grove es el barrio más antiguo de Miami y sigue siendo el más verde: banianos sobre las calles, veleros en Dinner Key, los jardines de Vizcaya y los cafés alrededor de CocoWalk. Nuestros ramos llevan un poco de esa calidez a casa, armados a mano en nuestro estudio y entregados el mismo día.",
      deliveryNote: "Coconut Grove está dentro de nuestra zona base, así que la mayoría de las direcciones pagan la tarifa estándar.",
      bouquetsTitle: "Ramos cálidos y naturales para el Grove",
      occasionsTitle: "Momentos en el Grove",
      occasions: "Un brunch de cumpleaños, una casa nueva bajo los banianos, un aniversario junto a la bahía o un agradecimiento a un buen vecino. Elige el tamaño (hasta 300 rosas), en papel kraft natural o en melocotón suave.",
      faqs: [
        { q: "¿Cuánto cuesta la entrega de flores en Coconut Grove?", a: "Desde aprox. {price} en la mayoría de las direcciones, porque el Grove está cerca de nuestro estudio." },
        { q: "¿Entregan en casas con reja o calles privadas del Grove?", a: "Sí. Escribe en las notas el código de la reja o cómo entrar, y un teléfono." },
        { q: "¿Qué ramo va con un estilo relajado y natural?", a: "Citrus Bloom, en papel kraft natural, o Sunkissed, en blanco y naranja, tienen esa calidez tan del Grove." },
      ],
    },
  },

  // ───────────────────────────── North Miami (17 mi) ──────────────────────
  {
    slug: "flower-delivery-north-miami",
    roomDecor: true,
    slugEs: "flores-a-domicilio-north-miami",
    name: "North Miami",
    miles: 17,
    bouquets: ["golden-ardor", "fuchsia-glow", "scarlet-devotion"],
    colors: ["red", "yellow", "pink"],
    nearby: ["flower-delivery-aventura", "flower-delivery-miami-beach", "flower-delivery-hialeah", "flower-delivery-wynwood"],
    en: {
      seoTitle: "Flower Delivery North Miami | Same-Day Roses – Amorelia",
      seoDescription: "Same-day rose delivery in North Miami, about {miles} miles from our atelier. Order before 3 PM; delivery from about {price}.",
      h1: "Same-Day Rose Delivery in North Miami",
      intro: "North Miami mixes neighborhood life with culture — the Museum of Contemporary Art, FIU's Biscayne Bay campus and the mangroves of Oleta River State Park just up the road. Whether your roses are going home, to campus or to work, we hand-tie them in our atelier and deliver the same day.",
      deliveryNote: "For the FIU Biscayne Bay campus or an office, include the building and a phone number so we can hand it over quickly.",
      bouquetsTitle: "Vibrant bouquets for North Miami",
      occasionsTitle: "Reasons to celebrate",
      occasions: "Birthdays, graduations, a new job, Mother's Day or a romantic surprise. Choose your size (up to 300 roses) in natural or glitter finishes and add a handwritten note.",
      faqs: [
        { q: "Do you deliver to FIU's Biscayne Bay campus?", a: "Yes. Add the recipient's full name, the building and a phone number; for graduations, write the ceremony time in the notes." },
        { q: "How much is flower delivery to North Miami?", a: "From about {price}, depending on the exact address. You see the final price before paying." },
        { q: "Can I send roses to North Miami Beach too?", a: "Yes. Enter the full address and the calculator shows the exact price for that location." },
      ],
    },
    es: {
      seoTitle: "Flores a domicilio en North Miami | Rosas el mismo día",
      seoDescription: "Ramos de rosas a domicilio en North Miami el mismo día, a unas {miles} millas de nuestro estudio. Pide antes de las 3 PM; desde aprox. {price}.",
      h1: "Rosas a domicilio el mismo día en North Miami",
      intro: "North Miami mezcla vida de barrio y cultura: el Museo de Arte Contemporáneo, el campus Biscayne Bay de FIU y los manglares del Oleta River State Park a pocos minutos. Vayan tus rosas a una casa, al campus o al trabajo, las armamos a mano en nuestro estudio y las entregamos el mismo día.",
      deliveryNote: "Para el campus Biscayne Bay de FIU o una oficina, indica el edificio y un teléfono para entregarlo rápido.",
      bouquetsTitle: "Ramos llenos de color para North Miami",
      occasionsTitle: "Motivos para celebrar",
      occasions: "Cumpleaños, graduaciones, un trabajo nuevo, el Día de las Madres o una sorpresa romántica. Elige el tamaño (hasta 300 rosas), naturales o con brillo, y añade una nota escrita a mano.",
      faqs: [
        { q: "¿Entregan en el campus Biscayne Bay de FIU?", a: "Sí. Indica el nombre completo, el edificio y un teléfono; para graduaciones, escribe en las notas la hora de la ceremonia." },
        { q: "¿Cuánto cuesta la entrega de flores en North Miami?", a: "Desde aprox. {price}, según la dirección exacta. Ves el precio final antes de pagar." },
        { q: "¿También envían rosas a North Miami Beach?", a: "Sí. Escribe la dirección completa y el calculador te muestra el precio exacto para esa ubicación." },
      ],
    },
  },

  // ───────────────────────────── Fort Lauderdale (35 mi) ──────────────────
  {
    slug: "flower-delivery-fort-lauderdale",
    roomDecor: true,
    slugEs: "flores-a-domicilio-fort-lauderdale",
    name: "Fort Lauderdale",
    miles: 35,
    bouquets: ["azure-tide", "crimson-and-ivory", "sunkissed"],
    colors: ["blue", "white", "red"],
    nearby: ["flower-delivery-hollywood", "flower-delivery-weston", "flower-delivery-pembroke-pines", "flower-delivery-hallandale-beach"],
    en: {
      seoTitle: "Flower Delivery Fort Lauderdale | Rose Bouquets – Amorelia",
      seoDescription: "Luxury rose bouquets delivered from Miami to Fort Lauderdale. Order before 3 PM for same-day delivery; from about {price}.",
      h1: "Rose Bouquet Delivery in Fort Lauderdale",
      intro: "Fort Lauderdale lives by the water — boats along its canals, Las Olas Boulevard at sunset and miles of beach. It is a drive up from our Miami atelier, but our roses travel well: hand-tied to order, wrapped with care and delivered to Fort Lauderdale the same day.",
      deliveryNote: "Fort Lauderdale is about {miles} miles from our atelier, so the earlier you order, the more room we have to deliver at the time you want.",
      bouquetsTitle: "Bouquets for life by the water",
      occasionsTitle: "Celebrations in Fort Lauderdale",
      occasions: "Anniversaries, birthdays, a celebration on Las Olas, a new home by the canals or a surprise for someone far from family. Choose your size (up to 300 roses) and add a handwritten note.",
      faqs: [
        { q: "Do you really deliver from Miami to Fort Lauderdale?", a: "Yes. We deliver up to 90 miles from our Miami atelier, and Fort Lauderdale is well within that range." },
        { q: "How much is flower delivery to Fort Lauderdale?", a: "From about {price}, depending on the exact address. The calculator shows the final price before you pay." },
        { q: "When should I order for Fort Lauderdale?", a: "Before 3 PM, Monday to Saturday, for same-day delivery. For a specific time or a very large bouquet, ordering a day ahead is best." },
      ],
    },
    es: {
      seoTitle: "Flores a domicilio en Fort Lauderdale | Ramos de rosas",
      seoDescription: "Ramos de rosas de lujo de Miami a Fort Lauderdale. Pide antes de las 3 PM para recibirlos el mismo día; desde aprox. {price}.",
      h1: "Ramos de rosas a domicilio en Fort Lauderdale",
      intro: "Fort Lauderdale vive junto al agua: barcos en sus canales, Las Olas Boulevard al atardecer y kilómetros de playa. Está a un buen trayecto de nuestro estudio de Miami, pero nuestras rosas viajan bien: armadas a mano por encargo, envueltas con cuidado y entregadas en Fort Lauderdale el mismo día.",
      deliveryNote: "Fort Lauderdale está a unas {miles} millas de nuestro estudio, así que cuanto antes pidas, más margen tenemos para entregar a la hora que quieres.",
      bouquetsTitle: "Ramos para la vida junto al agua",
      occasionsTitle: "Celebraciones en Fort Lauderdale",
      occasions: "Aniversarios, cumpleaños, una celebración en Las Olas, una casa nueva junto a los canales o una sorpresa para alguien lejos de su familia. Elige el tamaño (hasta 300 rosas) y añade una nota escrita a mano.",
      faqs: [
        { q: "¿De verdad entregan desde Miami en Fort Lauderdale?", a: "Sí. Entregamos hasta 90 millas desde nuestro estudio de Miami, y Fort Lauderdale está dentro de ese rango." },
        { q: "¿Cuánto cuesta la entrega de flores en Fort Lauderdale?", a: "Desde aprox. {price}, según la dirección exacta. El calculador te muestra el precio final antes de pagar." },
        { q: "¿Cuándo debo pedir para Fort Lauderdale?", a: "Antes de las 3 PM, de lunes a sábado, para recibirlo el mismo día. Si necesitas una hora concreta o un ramo muy grande, mejor con un día de antelación." },
      ],
    },
  },

  // ───────────────────────────── Hollywood (26 mi) ────────────────────────
  {
    slug: "flower-delivery-hollywood",
    roomDecor: true,
    slugEs: "flores-a-domicilio-hollywood",
    name: "Hollywood",
    miles: 26,
    bouquets: ["sunkissed", "golden-sunshine", "fuchsia-glow"],
    colors: ["orange", "yellow", "pink"],
    nearby: ["flower-delivery-hallandale-beach", "flower-delivery-fort-lauderdale", "flower-delivery-pembroke-pines", "flower-delivery-aventura"],
    en: {
      seoTitle: "Flower Delivery Hollywood FL | Rose Bouquets – Amorelia",
      seoDescription: "Rose bouquets delivered in Hollywood, Florida, about {miles} miles from our Miami atelier. Same-day before 3 PM; from about {price}.",
      h1: "Flower Delivery in Hollywood, FL",
      intro: "Hollywood, Florida has a laid-back charm: the Broadwalk along the beach, ArtsPark at Young Circle and the restaurants on Hollywood Boulevard. Our cheerful, hand-tied rose bouquets match that sunny spirit, and we bring them up from our Miami atelier the same day.",
      deliveryNote: "Delivering to a beach rental or a hotel on the Broadwalk? Add the property name, the guest's name and a phone number.",
      bouquetsTitle: "Sunny bouquets for Hollywood",
      occasionsTitle: "Hollywood celebrations",
      occasions: "Birthdays at the beach, a family visit, an anniversary dinner on the Boulevard or a get-well wish. Choose your size (up to 300 roses) and add balloons or a teddy bear.",
      faqs: [
        { q: "Can you deliver to a vacation rental in Hollywood Beach?", a: "Yes. Include the property name or address, the guest's name and a phone number so we can hand it over directly." },
        { q: "How much is flower delivery to Hollywood, FL?", a: "From about {price}, depending on the exact address. You see the final price before paying." },
        { q: "Is same-day delivery available to Hollywood?", a: "Yes, for orders placed before 3 PM Miami time, Monday to Saturday." },
      ],
    },
    es: {
      seoTitle: "Flores a domicilio en Hollywood FL | Ramos de rosas",
      seoDescription: "Ramos de rosas a domicilio en Hollywood, Florida, a unas {miles} millas de nuestro estudio en Miami. El mismo día antes de las 3 PM; desde aprox. {price}.",
      h1: "Flores a domicilio en Hollywood, FL",
      intro: "Hollywood, Florida tiene un encanto relajado: el Broadwalk junto a la playa, el ArtsPark de Young Circle y los restaurantes de Hollywood Boulevard. Nuestros ramos alegres, armados a mano, van con ese espíritu soleado, y los llevamos desde nuestro estudio de Miami el mismo día.",
      deliveryNote: "¿Lo envías a un alquiler de playa o a un hotel del Broadwalk? Indica el nombre del lugar, el del huésped y un teléfono.",
      bouquetsTitle: "Ramos soleados para Hollywood",
      occasionsTitle: "Celebraciones en Hollywood",
      occasions: "Cumpleaños en la playa, una visita de familia, una cena de aniversario en el Boulevard o un deseo de pronta recuperación. Elige el tamaño (hasta 300 rosas) y añade globos o un oso de peluche.",
      faqs: [
        { q: "¿Entregan en alquileres vacacionales de Hollywood Beach?", a: "Sí. Indica el nombre o la dirección del lugar, el nombre del huésped y un teléfono para entregarlo directamente." },
        { q: "¿Cuánto cuesta la entrega de flores en Hollywood, FL?", a: "Desde aprox. {price}, según la dirección exacta. Ves el precio final antes de pagar." },
        { q: "¿Hay entrega el mismo día en Hollywood?", a: "Sí, si pides antes de las 3 PM, hora de Miami, de lunes a sábado." },
      ],
    },
  },

  // ───────────────────────────── Hallandale Beach (25 mi) ─────────────────
  {
    slug: "flower-delivery-hallandale-beach",
    slugEs: "flores-a-domicilio-hallandale-beach",
    name: "Hallandale Beach",
    miles: 25,
    bouquets: ["violet-majesty", "ivory-elegance", "timeless-romance"],
    colors: ["purple", "white", "pink"],
    nearby: ["flower-delivery-aventura", "flower-delivery-hollywood", "flower-delivery-sunny-isles-beach", "flower-delivery-pembroke-pines"],
    en: {
      seoTitle: "Flower Delivery Hallandale Beach | Roses – Amorelia",
      seoDescription: "Rose bouquets delivered in Hallandale Beach, about {miles} miles from our Miami atelier. Same-day before 3 PM; delivery from about {price}.",
      h1: "Rose Delivery in Hallandale Beach",
      intro: "Hallandale Beach sits between Aventura and Hollywood, with oceanfront condos on one side and Gulfstream Park on the other. It is a place for good company and good celebrations — and a generous bouquet of fresh roses, hand-tied in our Miami atelier, is always welcome.",
      deliveryNote: "Many Hallandale addresses are condominiums: add the building, the unit and a phone number for the front desk.",
      bouquetsTitle: "Elegant bouquets for Hallandale",
      occasionsTitle: "Occasions in Hallandale Beach",
      occasions: "Anniversaries, birthdays, a dinner out, a visit from the grandchildren or a simple \"I'm thinking of you\". Choose your size (up to 300 roses) and add a handwritten note.",
      faqs: [
        { q: "Do you deliver to oceanfront condos in Hallandale Beach?", a: "Yes. Include the building name, unit and a contact number so the front desk or concierge can receive it." },
        { q: "How much is flower delivery to Hallandale Beach?", a: "From about {price}, depending on the exact address." },
        { q: "Can I send it as a surprise?", a: "Yes. Add the recipient's phone number in the delivery notes so the delivery goes smoothly, and write your message for the card." },
      ],
    },
    es: {
      seoTitle: "Flores a domicilio en Hallandale Beach | Ramos de rosas",
      seoDescription: "Ramos de rosas a domicilio en Hallandale Beach, a unas {miles} millas de nuestro estudio en Miami. El mismo día antes de las 3 PM; desde aprox. {price}.",
      h1: "Ramos de rosas a domicilio en Hallandale Beach",
      intro: "Hallandale Beach está entre Aventura y Hollywood, con condominios frente al mar a un lado y Gulfstream Park al otro. Es un lugar de buena compañía y buenas celebraciones, y un ramo generoso de rosas frescas, armado a mano en nuestro estudio de Miami, siempre es bienvenido.",
      deliveryNote: "Muchas direcciones de Hallandale son condominios: indica el edificio, el apartamento y un teléfono para la recepción.",
      bouquetsTitle: "Ramos elegantes para Hallandale",
      occasionsTitle: "Ocasiones en Hallandale Beach",
      occasions: "Aniversarios, cumpleaños, una cena fuera, la visita de los nietos o un simple «pienso en ti». Elige el tamaño (hasta 300 rosas) y añade una nota escrita a mano.",
      faqs: [
        { q: "¿Entregan en condominios frente al mar en Hallandale Beach?", a: "Sí. Indica el nombre del edificio, el apartamento y un teléfono para que la recepción o el conserje lo reciba." },
        { q: "¿Cuánto cuesta la entrega de flores en Hallandale Beach?", a: "Desde aprox. {price}, según la dirección exacta." },
        { q: "¿Puedo enviarlo como sorpresa?", a: "Sí. Escribe en las notas el teléfono de la persona para que la entrega sea fácil, y tu mensaje para la tarjeta." },
      ],
    },
  },

  // ───────────────────────────── Homestead (32 mi) ────────────────────────
  {
    slug: "flower-delivery-homestead",
    roomDecor: true,
    slugEs: "flores-a-domicilio-homestead",
    name: "Homestead",
    miles: 32,
    bouquets: ["sunkissed", "golden-sunshine", "citrus-bloom", "scarlet-devotion"],
    colors: ["orange", "yellow", "red"],
    nearby: ["flower-delivery-kendall", "flower-delivery-pinecrest", "flower-delivery-coral-gables"],
    en: {
      seoTitle: "Flower Delivery Homestead FL | Rose Bouquets – Amorelia",
      seoDescription: "Rose bouquets delivered to Homestead and the Redland from our Miami atelier. Order early for same-day delivery; from about {price}, or pick up free.",
      h1: "Rose Bouquet Delivery in Homestead",
      intro: "Homestead is where Miami opens up — farm stands, plant nurseries and the Redland's fruit groves, with the Everglades and Biscayne National Park just down the road. It is a long drive from the city, so we make sure your roses arrive as fresh as when we tied them in our Miami atelier.",
      deliveryNote: "For same-day delivery at this distance, the earlier you order, the better. Coming to Miami anyway? Pick it up for free at our atelier.",
      bouquetsTitle: "Bouquets with a country soul",
      occasionsTitle: "Family moments in South Dade",
      occasions: "Quinceañeras, birthdays, Mother's Day at home or a thank-you for a neighbor: big families and big celebrations deserve big bouquets. Choose your size (up to 300 roses), add a teddy bear or balloons, and a handwritten note.",
      faqs: [
        { q: "Do you deliver to Homestead and the Redland?", a: "Yes, to homes in Homestead, Florida City and the Redland area. Add any gate code or directions in the delivery notes." },
        { q: "How much does flower delivery to Homestead cost?", a: "From about {price}, depending on the exact address. If you prefer, store pickup in Miami is free." },
        { q: "When should I order for Homestead?", a: "Before 3 PM, Monday to Saturday, for same-day delivery; for a specific time, ordering a day ahead gives us the most room." },
      ],
    },
    es: {
      seoTitle: "Flores a domicilio en Homestead FL | Ramos de rosas",
      seoDescription: "Ramos de rosas a domicilio en Homestead y el Redland desde nuestro estudio en Miami. Pide temprano para el mismo día; desde aprox. {price} o recogida gratis.",
      h1: "Ramos de rosas a domicilio en Homestead",
      intro: "Homestead es donde Miami se abre al campo: puestos de frutas, viveros y los huertos del Redland, con los Everglades y el Parque Nacional Biscayne a pocos minutos. Es un trayecto largo desde la ciudad, por eso cuidamos que tus rosas lleguen tan frescas como cuando las armamos en nuestro estudio de Miami.",
      deliveryNote: "Para recibirlo el mismo día con esta distancia, cuanto antes pidas, mejor. ¿Vas a pasar por Miami? Recógelo gratis en nuestro estudio.",
      bouquetsTitle: "Ramos con alma de campo",
      occasionsTitle: "Momentos en familia en el sur de Miami-Dade",
      occasions: "Quinceañeras, cumpleaños, el Día de las Madres en casa o un agradecimiento a un vecino: las familias grandes y las fiestas grandes merecen ramos grandes. Elige el tamaño (hasta 300 rosas), añade un oso de peluche o globos y una nota escrita a mano.",
      faqs: [
        { q: "¿Entregan en Homestead y el Redland?", a: "Sí, en casas de Homestead, Florida City y la zona del Redland. Escribe en las notas el código de la reja o cómo llegar." },
        { q: "¿Cuánto cuesta la entrega de flores en Homestead?", a: "Desde aprox. {price}, según la dirección exacta. Si prefieres, la recogida en la tienda de Miami es gratis." },
        { q: "¿Con cuánta anticipación pido para Homestead?", a: "Antes de las 3 PM para el mismo día, de lunes a sábado; si necesitas una hora concreta, pedir con un día de antelación nos da más margen." },
      ],
    },
  },

  // ───────────────────────────── Key Biscayne (18 mi) ─────────────────────
  {
    slug: "flower-delivery-key-biscayne",
    roomDecor: true,
    slugEs: "flores-a-domicilio-key-biscayne",
    name: "Key Biscayne",
    miles: 18,
    bouquets: ["azure-tide", "ivory-elegance", "aurora-blush"],
    colors: ["white", "blue"],
    nearby: ["flower-delivery-brickell", "flower-delivery-coconut-grove", "flower-delivery-downtown-miami", "flower-delivery-coral-gables"],
    en: {
      seoTitle: "Flower Delivery Key Biscayne | Island Rose Bouquets – Amorelia",
      seoDescription: "Fresh rose bouquets delivered to Key Biscayne, across the Rickenbacker Causeway. Order before 3 PM for same-day delivery; from about {price}.",
      h1: "Rose Delivery in Key Biscayne",
      intro: "Key Biscayne has its own rhythm: one causeway in, ocean on every side and a village that feels a world away from the city. We hand-tie your bouquet in our Miami atelier and drive it across the Rickenbacker Causeway to homes and oceanfront condos throughout the Village of Key Biscayne.",
      deliveryNote: "For a condo, add the building name, unit and a phone number so the front desk can receive it.",
      bouquetsTitle: "Bouquets that suit the island",
      occasionsTitle: "Moments worth celebrating here",
      occasions: "A birthday brunch after a morning at Crandon Park, an anniversary dinner watching the sunset over Biscayne Bay, or a welcome bouquet for family arriving for the holidays. Choose your size (up to 300 roses) and add a handwritten note.",
      faqs: [
        { q: "Do you deliver to oceanfront condos on Key Biscayne?", a: "Yes. Include the building, unit and a contact number; if the recipient is out, the front desk or concierge can usually hold it." },
        { q: "How much does it cost to send roses to Key Biscayne?", a: "From about {price}, depending on the exact address. The final price appears before you pay." },
        { q: "Is same-day delivery possible to the island?", a: "Yes, for orders placed before 3 PM Miami time, Monday to Saturday." },
      ],
    },
    es: {
      seoTitle: "Flores a domicilio en Key Biscayne | Ramos de rosas",
      seoDescription: "Ramos de rosas frescas a domicilio en Key Biscayne, cruzando el Rickenbacker Causeway. Pide antes de las 3 PM y llega el mismo día; desde aprox. {price}.",
      h1: "Ramos de rosas a domicilio en Key Biscayne",
      intro: "Key Biscayne tiene su propio ritmo: una sola vía de entrada, mar por todos lados y un pueblo que parece lejos de la ciudad. Armamos tu ramo a mano en nuestro estudio de Miami y lo llevamos por el Rickenbacker Causeway a casas y condominios frente al mar en todo el Village of Key Biscayne.",
      deliveryNote: "Si es un condominio, escribe el nombre del edificio, el apartamento y un teléfono para que la recepción lo reciba.",
      bouquetsTitle: "Ramos que van con la isla",
      occasionsTitle: "Momentos que se celebran aquí",
      occasions: "Un brunch de cumpleaños después de una mañana en Crandon Park, una cena de aniversario viendo el atardecer sobre la bahía de Biscayne o un ramo de bienvenida para la familia que llega en las fiestas. Elige el tamaño (hasta 300 rosas) y añade una nota escrita a mano.",
      faqs: [
        { q: "¿Entregan en condominios frente al mar en Key Biscayne?", a: "Sí. Indica el edificio, el apartamento y un teléfono de contacto; si la persona no está, normalmente la recepción o el conserje lo recibe." },
        { q: "¿Cuánto cuesta enviar rosas a Key Biscayne?", a: "Desde aprox. {price}, según la dirección exacta. El precio final aparece antes de pagar." },
        { q: "¿Se puede recibir el mismo día en la isla?", a: "Sí, si pides antes de las 3 PM, hora de Miami, de lunes a sábado." },
      ],
    },
  },

  // ───────────────────────────── Pinecrest (11 mi) ────────────────────────
  {
    slug: "flower-delivery-pinecrest",
    roomDecor: true,
    slugEs: "flores-a-domicilio-pinecrest",
    name: "Pinecrest",
    miles: 11,
    bouquets: ["aurora-blush", "ivory-elegance", "citrus-bloom"],
    colors: ["pink", "white", "orange"],
    nearby: ["flower-delivery-kendall", "flower-delivery-coral-gables", "flower-delivery-coconut-grove", "flower-delivery-homestead"],
    en: {
      seoTitle: "Flower Delivery Pinecrest FL | Rose Bouquets – Amorelia",
      seoDescription: "Hand-tied rose bouquets delivered in Pinecrest, about {miles} miles from our Miami atelier. Same-day before 3 PM; from about {price}.",
      h1: "Flower Delivery in Pinecrest",
      intro: "Pinecrest is all leafy streets, large family homes and the tropical paths of Pinecrest Gardens. It is the kind of place where people still bring flowers for a birthday or a dinner invitation — and we make it easy, with bouquets hand-tied in our Miami atelier and delivered the same day.",
      deliveryNote: "Many Pinecrest homes have gates or long driveways: add any gate code and a phone number so we can reach the door.",
      bouquetsTitle: "Garden-fresh bouquets for Pinecrest",
      occasionsTitle: "Pinecrest occasions",
      occasions: "Birthdays, Mother's Day, a new baby, a dinner invitation, a teacher's thank-you or an anniversary at home. Choose your size (up to 300 roses) and add a handwritten note.",
      faqs: [
        { q: "Can you deliver to a gated home in Pinecrest?", a: "Yes. Write the gate code or access instructions and a phone number in the delivery notes." },
        { q: "How much is flower delivery to Pinecrest?", a: "From about {price}, depending on the exact address." },
        { q: "What is a good bouquet for a dinner host?", a: "A medium bouquet in soft colors, like Aurora Blush, or all white, like Ivory Elegance, is a gracious thank-you." },
      ],
    },
    es: {
      seoTitle: "Flores a domicilio en Pinecrest FL | Ramos de rosas",
      seoDescription: "Ramos de rosas armados a mano a domicilio en Pinecrest, a unas {miles} millas de nuestro estudio en Miami. El mismo día antes de las 3 PM; desde aprox. {price}.",
      h1: "Flores a domicilio en Pinecrest",
      intro: "Pinecrest es calles arboladas, casas familiares grandes y los senderos tropicales de Pinecrest Gardens. Es de esos lugares donde todavía se llevan flores a un cumpleaños o a una cena, y nosotros lo hacemos fácil: ramos armados a mano en nuestro estudio de Miami y entregados el mismo día.",
      deliveryNote: "Muchas casas de Pinecrest tienen reja o una entrada larga: indica el código de la reja y un teléfono para llegar hasta la puerta.",
      bouquetsTitle: "Ramos frescos como un jardín para Pinecrest",
      occasionsTitle: "Ocasiones en Pinecrest",
      occasions: "Cumpleaños, el Día de las Madres, un bebé que llega, una invitación a cenar, un agradecimiento a una maestra o un aniversario en casa. Elige el tamaño (hasta 300 rosas) y añade una nota escrita a mano.",
      faqs: [
        { q: "¿Entregan en casas con reja en Pinecrest?", a: "Sí. Escribe en las notas el código de la reja o cómo entrar, y un teléfono." },
        { q: "¿Cuánto cuesta la entrega de flores en Pinecrest?", a: "Desde aprox. {price}, según la dirección exacta." },
        { q: "¿Qué ramo regalo a quien me invita a cenar?", a: "Un ramo mediano en tonos suaves, como Aurora Blush, o todo blanco, como Ivory Elegance, es un agradecimiento muy elegante." },
      ],
    },
  },

  // ───────────────────────────── Sunny Isles Beach (26 mi) ────────────────
  {
    slug: "flower-delivery-sunny-isles-beach",
    roomDecor: true,
    slugEs: "flores-a-domicilio-sunny-isles-beach",
    name: "Sunny Isles Beach",
    miles: 26,
    bouquets: ["noir-romance", "azure-tide", "violet-majesty"],
    colors: ["blue", "purple", "red"],
    nearby: ["flower-delivery-aventura", "flower-delivery-miami-beach", "flower-delivery-hallandale-beach", "flower-delivery-north-miami"],
    en: {
      seoTitle: "Flower Delivery Sunny Isles Beach | Luxury Roses – Amorelia",
      seoDescription: "Luxury rose bouquets delivered to the oceanfront towers of Sunny Isles Beach. Same-day before 3 PM; delivery from about {price}.",
      h1: "Luxury Flower Delivery in Sunny Isles Beach",
      intro: "Sunny Isles Beach is a skyline of glass towers rising over the ocean along Collins Avenue, with the Newport Fishing Pier stretching into the Atlantic. Flowers here have to hold their own against that view — which is why we send generous, hand-tied rose bouquets from our Miami atelier the same day.",
      deliveryNote: "Almost every address here is a tower: include the building, unit and a phone number for the concierge.",
      bouquetsTitle: "Bouquets with a view",
      occasionsTitle: "Celebrating by the ocean",
      occasions: "Anniversaries, birthdays, a welcome for guests from abroad, a romantic surprise or a thank-you for a wonderful host. Choose your size (up to 300 roses) in natural, painted or glitter finishes.",
      faqs: [
        { q: "Do you deliver to towers on Collins Avenue?", a: "Yes. Add the building name, unit and a contact number; the concierge or front desk usually receives the bouquet." },
        { q: "How much is flower delivery to Sunny Isles Beach?", a: "From about {price}, depending on the exact address." },
        { q: "Can I order from abroad for someone in Sunny Isles?", a: "Yes. You pay online and write your message in the note; we deliver to the address you choose in Sunny Isles Beach." },
      ],
    },
    es: {
      seoTitle: "Flores a domicilio en Sunny Isles Beach | Rosas de lujo",
      seoDescription: "Ramos de rosas de lujo a domicilio en las torres frente al mar de Sunny Isles Beach. El mismo día antes de las 3 PM; entrega desde aprox. {price}.",
      h1: "Flores de lujo a domicilio en Sunny Isles Beach",
      intro: "Sunny Isles Beach es un horizonte de torres de cristal sobre el mar a lo largo de Collins Avenue, con el muelle Newport Fishing Pier entrando en el Atlántico. Aquí las flores tienen que estar a la altura de la vista; por eso enviamos ramos generosos, armados a mano en nuestro estudio de Miami, el mismo día.",
      deliveryNote: "Casi todas las direcciones son torres: indica el edificio, el apartamento y un teléfono para el conserje.",
      bouquetsTitle: "Ramos con vista al mar",
      occasionsTitle: "Celebrar frente al océano",
      occasions: "Aniversarios, cumpleaños, la bienvenida a visitas del extranjero, una sorpresa romántica o un agradecimiento a un gran anfitrión. Elige el tamaño (hasta 300 rosas), con acabado natural, pintado o con brillo.",
      faqs: [
        { q: "¿Entregan en las torres de Collins Avenue?", a: "Sí. Indica el nombre del edificio, el apartamento y un teléfono; normalmente el conserje o la recepción recibe el ramo." },
        { q: "¿Cuánto cuesta la entrega de flores en Sunny Isles Beach?", a: "Desde aprox. {price}, según la dirección exacta." },
        { q: "¿Puedo pedir desde otro país para alguien en Sunny Isles?", a: "Sí. Pagas en línea y escribes tu mensaje en la nota; entregamos en la dirección que elijas en Sunny Isles Beach." },
      ],
    },
  },

  // ───────────────────────────── Weston (28 mi) ───────────────────────────
  {
    slug: "flower-delivery-weston",
    slugEs: "flores-a-domicilio-weston",
    name: "Weston",
    miles: 28,
    bouquets: ["golden-ardor", "timeless-romance", "aurora-blush"],
    colors: ["red", "yellow", "pink"],
    nearby: ["flower-delivery-pembroke-pines", "flower-delivery-fort-lauderdale", "flower-delivery-doral", "flower-delivery-hollywood"],
    en: {
      seoTitle: "Flower Delivery Weston FL | Rose Bouquets – Amorelia",
      seoDescription: "Rose bouquets delivered in Weston, Florida, about {miles} miles from our Miami atelier. Order before 3 PM for same-day delivery; from about {price}.",
      h1: "Rose Bouquet Delivery in Weston",
      intro: "Weston is a planned community of lakes, parks and quiet neighborhoods on the western edge of Broward, home to many families who moved here from all over Latin America. We hand-tie your roses in our Miami atelier and make the drive to Weston the same day, so the celebration feels a little closer to home.",
      deliveryNote: "Many Weston neighborhoods have guard gates: add the community name, any gate instructions and a phone number.",
      bouquetsTitle: "Bouquets Weston families love",
      occasionsTitle: "Celebrations in Weston",
      occasions: "Birthdays, Mother's Day, quinceañeras, a graduation or a surprise for someone far from their family. Choose your size (up to 300 roses) and add a teddy bear, balloons or a handwritten note.",
      faqs: [
        { q: "Can you deliver to gated communities in Weston?", a: "Yes. Add the community name, any gate or guard instructions and a phone number in the delivery notes." },
        { q: "How much is flower delivery to Weston?", a: "From about {price}, depending on the exact address. You see the final price before paying." },
        { q: "Can I order in Spanish?", a: "Yes. Our website is in Spanish and English, and you can write the card message in either language." },
      ],
    },
    es: {
      seoTitle: "Flores a domicilio en Weston FL | Ramos de rosas",
      seoDescription: "Ramos de rosas a domicilio en Weston, Florida, a unas {miles} millas de nuestro estudio en Miami. Pide antes de las 3 PM y llega el mismo día; desde aprox. {price}.",
      h1: "Ramos de rosas a domicilio en Weston",
      intro: "Weston es una ciudad planificada de lagos, parques y barrios tranquilos en el extremo oeste de Broward, hogar de muchas familias que llegaron de toda Latinoamérica. Armamos tus rosas a mano en nuestro estudio de Miami y hacemos el viaje hasta Weston el mismo día, para que la celebración se sienta un poco más cerca de casa.",
      deliveryNote: "Muchas urbanizaciones de Weston tienen garita: indica el nombre de la comunidad, cómo entrar y un teléfono.",
      bouquetsTitle: "Los ramos favoritos de las familias de Weston",
      occasionsTitle: "Celebraciones en Weston",
      occasions: "Cumpleaños, el Día de las Madres, los quince, una graduación o una sorpresa para alguien lejos de su familia. Elige el tamaño (hasta 300 rosas) y añade un oso de peluche, globos o una nota escrita a mano.",
      faqs: [
        { q: "¿Entregan en urbanizaciones con garita en Weston?", a: "Sí. Escribe en las notas el nombre de la comunidad, las indicaciones para la garita y un teléfono." },
        { q: "¿Cuánto cuesta la entrega de flores en Weston?", a: "Desde aprox. {price}, según la dirección exacta. Ves el precio final antes de pagar." },
        { q: "¿Puedo pedir en español?", a: "Sí. Nuestra web está en español y en inglés, y puedes escribir la tarjeta en el idioma que prefieras." },
      ],
    },
  },

  // ───────────────────────────── Downtown Miami (10 mi) ───────────────────
  {
    slug: "flower-delivery-downtown-miami",
    roomDecor: true,
    slugEs: "flores-a-domicilio-downtown-miami",
    name: "Downtown Miami",
    miles: 10,
    bouquets: ["crimson-and-ivory", "golden-ardor", "noir-romance"],
    colors: ["red", "white", "yellow"],
    nearby: ["flower-delivery-brickell", "flower-delivery-wynwood", "flower-delivery-miami-beach", "flower-delivery-hialeah"],
    en: {
      seoTitle: "Flower Delivery Downtown Miami | Rose Bouquets – Amorelia",
      seoDescription: "Rose bouquets delivered to offices and condos in Downtown Miami, {miles} miles from our atelier. Same-day before 3 PM; delivery from about {price}.",
      h1: "Flower Delivery in Downtown Miami",
      intro: "Downtown Miami is offices, condos and culture in a few busy blocks — from Bayfront Park to the Adrienne Arsht Center and the towers along Biscayne Boulevard. We hand-tie your roses in our atelier and deliver them downtown the same day, to a desk, a front desk or a door.",
      deliveryNote: "For office deliveries, add the company name, floor and the recipient's phone number so security can let us up or call them down.",
      bouquetsTitle: "Bouquets that brighten an office",
      occasionsTitle: "Downtown occasions",
      occasions: "A birthday at work, a promotion, a client thank-you, a pre-show surprise at the Arsht Center or an anniversary dinner. Choose your size (up to 300 roses) and add a handwritten note.",
      faqs: [
        { q: "Can you deliver flowers to an office building downtown?", a: "Yes. Include the company name, floor or suite and a phone number; many buildings require the recipient to come down to the lobby." },
        { q: "How much is flower delivery in Downtown Miami?", a: "From about {price} for most addresses." },
        { q: "Can I send flowers to a coworker as a surprise?", a: "Yes. Add their name, the company, the floor and a phone number, and write your message for the card." },
      ],
    },
    es: {
      seoTitle: "Flores a domicilio en Downtown Miami | Ramos de rosas",
      seoDescription: "Ramos de rosas a domicilio en oficinas y condominios de Downtown Miami, a {miles} millas de nuestro estudio. El mismo día antes de las 3 PM; desde aprox. {price}.",
      h1: "Flores a domicilio en Downtown Miami",
      intro: "Downtown Miami es oficinas, condominios y cultura en unas pocas cuadras muy activas: desde Bayfront Park hasta el Adrienne Arsht Center y las torres de Biscayne Boulevard. Armamos tus rosas a mano en nuestro estudio y las entregamos en el centro el mismo día, en un escritorio, una recepción o una puerta.",
      deliveryNote: "Para entregas en oficinas, indica el nombre de la empresa, el piso y el teléfono de la persona para que seguridad nos deje subir o la llame.",
      bouquetsTitle: "Ramos que alegran una oficina",
      occasionsTitle: "Ocasiones en el centro",
      occasions: "Un cumpleaños en el trabajo, un ascenso, un agradecimiento a un cliente, una sorpresa antes de una función en el Arsht Center o una cena de aniversario. Elige el tamaño (hasta 300 rosas) y añade una nota escrita a mano.",
      faqs: [
        { q: "¿Entregan flores en edificios de oficinas del centro?", a: "Sí. Indica el nombre de la empresa, el piso u oficina y un teléfono; en muchos edificios la persona tiene que bajar al lobby." },
        { q: "¿Cuánto cuesta la entrega de flores en Downtown Miami?", a: "Desde aprox. {price} en la mayoría de las direcciones." },
        { q: "¿Puedo enviar flores sorpresa a un compañero de trabajo?", a: "Sí. Indica su nombre, la empresa, el piso y un teléfono, y escribe tu mensaje para la tarjeta." },
      ],
    },
  },

  // ───────────────────────────── Wynwood (11 mi) ──────────────────────────
  {
    slug: "flower-delivery-wynwood",
    roomDecor: true,
    slugEs: "flores-a-domicilio-wynwood",
    name: "Wynwood",
    miles: 11,
    bouquets: ["sapphire-dream", "emerald-whisper", "fuchsia-glow", "noir-romance"],
    colors: ["blue", "green", "pink"],
    nearby: ["flower-delivery-downtown-miami", "flower-delivery-brickell", "flower-delivery-miami-beach", "flower-delivery-north-miami"],
    en: {
      seoTitle: "Flower Delivery Wynwood Miami | Bold Rose Bouquets – Amorelia",
      seoDescription: "Same-day rose delivery in Wynwood, {miles} miles from our atelier. Painted blue, green and black-wrapped bouquets for Miami's art district; from about {price}.",
      h1: "Flower Delivery in Wynwood",
      intro: "Wynwood is Miami's open-air gallery: murals on every wall, studios, cafés and some of the city's most talked-about restaurants. A neighborhood like this calls for flowers with personality — so alongside our classic reds, we hand-paint roses in blue and green and wrap them in black for a look that belongs next to a mural.",
      deliveryNote: "We deliver to lofts, studios and restaurant tables — add the business name and a phone number.",
      bouquetsTitle: "Bouquets with an artist's eye",
      occasionsTitle: "When Wynwood celebrates",
      occasions: "A gallery opening, a first date at a new restaurant, a birthday at the studio or a congratulations for a friend's show — and every December, when Miami Art Week fills the streets. Choose your size (up to 300 roses) in natural, painted or glitter finishes.",
      faqs: [
        { q: "Can you deliver to a gallery, studio or restaurant in Wynwood?", a: "Yes. Add the business name, the recipient's name and a phone number so it is handed to the right person." },
        { q: "Do you have unusual colors for a creative gift?", a: "Yes — blue, green and black-wrapped designs are hand-painted to order, and you can choose glitter on most bouquets." },
        { q: "How much is delivery to Wynwood?", a: "From about {price}, depending on the exact address; you see the final price before paying." },
      ],
    },
    es: {
      seoTitle: "Flores a domicilio en Wynwood Miami | Ramos de rosas",
      seoDescription: "Ramos de rosas a domicilio en Wynwood el mismo día, a {miles} millas de nuestro estudio. Rosas pintadas en azul y verde y papel negro; desde aprox. {price}.",
      h1: "Flores a domicilio en Wynwood",
      intro: "Wynwood es la galería al aire libre de Miami: murales en cada pared, estudios, cafés y algunos de los restaurantes más comentados de la ciudad. Un barrio así pide flores con personalidad; por eso, además de nuestros rojos clásicos, pintamos rosas a mano en azul y verde y las envolvemos en negro, para un ramo que no desentona junto a un mural.",
      deliveryNote: "Entregamos en lofts, estudios y mesas de restaurante: indica el nombre del negocio y un teléfono.",
      bouquetsTitle: "Ramos con ojo de artista",
      occasionsTitle: "Cuando Wynwood celebra",
      occasions: "La inauguración de una exposición, una primera cita en un restaurante nuevo, un cumpleaños en el estudio o una felicitación por la muestra de un amigo; y cada diciembre, cuando la Miami Art Week llena las calles. Elige el tamaño (hasta 300 rosas), con acabado natural, pintado o con brillo.",
      faqs: [
        { q: "¿Entregan en galerías, estudios o restaurantes de Wynwood?", a: "Sí. Escribe el nombre del negocio, el de la persona y un teléfono para que se lo entreguen a quien corresponde." },
        { q: "¿Tienen colores poco comunes para un regalo creativo?", a: "Sí: los diseños azules, verdes y en papel negro se pintan a mano por encargo, y la mayoría de los ramos se pueden pedir con brillo." },
        { q: "¿Cuánto cuesta la entrega en Wynwood?", a: "Desde aprox. {price}, según la dirección exacta; ves el precio final antes de pagar." },
      ],
    },
  },

  // ───────────────────────────── Pembroke Pines (22 mi) ───────────────────
  {
    slug: "flower-delivery-pembroke-pines",
    slugEs: "flores-a-domicilio-pembroke-pines",
    name: "Pembroke Pines",
    miles: 22,
    bouquets: ["scarlet-devotion", "golden-sunshine", "aurora-blush"],
    colors: ["red", "yellow", "pink"],
    nearby: ["flower-delivery-weston", "flower-delivery-hollywood", "flower-delivery-fort-lauderdale", "flower-delivery-hallandale-beach"],
    en: {
      seoTitle: "Flower Delivery Pembroke Pines | Rose Bouquets – Amorelia",
      seoDescription: "Rose bouquets delivered in Pembroke Pines, about {miles} miles from our Miami atelier. Same-day before 3 PM; delivery from about {price}.",
      h1: "Flower Delivery in Pembroke Pines",
      intro: "Pembroke Pines is one of Broward's biggest residential cities — family neighborhoods, lakes, schools and weekend afternoons at C.B. Smith Park. When there is a birthday or a big day in the family, we hand-tie the roses in our Miami atelier and bring them to Pembroke Pines the same day.",
      deliveryNote: "If the address is in a gated community, add the community name, gate instructions and a phone number.",
      bouquetsTitle: "Bouquets for every family in Pembroke Pines",
      occasionsTitle: "Family celebrations",
      occasions: "Birthdays, Mother's Day, Valentine's Day, graduations or a get-well wish. Choose your size (up to 300 roses) and add a teddy bear, balloons or a handwritten note.",
      faqs: [
        { q: "Do you deliver to all of Pembroke Pines?", a: "Yes, east to west. The calculator shows the exact price for each address before you pay." },
        { q: "How much is flower delivery to Pembroke Pines?", a: "From about {price}, depending on the exact address." },
        { q: "Can I add a gift to the bouquet?", a: "Yes. You can add a teddy bear, helium balloons, butterflies or baby's breath letters to most bouquets." },
      ],
    },
    es: {
      seoTitle: "Flores a domicilio en Pembroke Pines | Ramos de rosas",
      seoDescription: "Ramos de rosas a domicilio en Pembroke Pines, a unas {miles} millas de nuestro estudio en Miami. El mismo día antes de las 3 PM; desde aprox. {price}.",
      h1: "Flores a domicilio en Pembroke Pines",
      intro: "Pembroke Pines es una de las ciudades residenciales más grandes de Broward: barrios familiares, lagos, escuelas y tardes de fin de semana en el C.B. Smith Park. Cuando hay un cumpleaños o un gran día en la familia, armamos las rosas a mano en nuestro estudio de Miami y las llevamos a Pembroke Pines el mismo día.",
      deliveryNote: "Si la dirección está en una urbanización cerrada, indica el nombre de la comunidad, cómo entrar y un teléfono.",
      bouquetsTitle: "Ramos para cada familia de Pembroke Pines",
      occasionsTitle: "Celebraciones en familia",
      occasions: "Cumpleaños, el Día de las Madres, San Valentín, graduaciones o un deseo de pronta recuperación. Elige el tamaño (hasta 300 rosas) y añade un oso de peluche, globos o una nota escrita a mano.",
      faqs: [
        { q: "¿Entregan en todo Pembroke Pines?", a: "Sí, de este a oeste. El calculador te muestra el precio exacto para cada dirección antes de pagar." },
        { q: "¿Cuánto cuesta la entrega de flores en Pembroke Pines?", a: "Desde aprox. {price}, según la dirección exacta." },
        { q: "¿Puedo añadir un regalo al ramo?", a: "Sí. En la mayoría de los ramos puedes añadir un oso de peluche, globos de helio, mariposas o letras de flor de nube." },
      ],
    },
  },
];

export function getBarrioBySlug(slug: string): BarrioPage | undefined {
  return BARRIO_PAGES.find((b) => b.slug === slug);
}

export function getBarrioBySlugEs(slugEs: string): BarrioPage | undefined {
  return BARRIO_PAGES.find((b) => b.slugEs === slugEs);
}
