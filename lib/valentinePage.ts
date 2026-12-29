/**
 * Página de San Valentín (28-dic-2026). Datos confirmados por Diego: se trabaja
 * el domingo 14-feb-2027 de 9 AM a 4 PM, pedidos hasta el jueves 11 a las 12 PM.
 * Las fechas viven en lib/holidayHours.ts; si cambian allí, cambiarlas aquí.
 * Después del 14 de febrero la página deja de mostrar las fechas de 2027 sola.
 */
import type { ValentinePhase } from "@/lib/holidayHours";

export const VALENTINE_PATH = { en: "/collections/valentines-flowers", es: "/collections/flores-san-valentin" };

/** Ramos y frases aprobados por Diego (28-dic-2026). Handles reales de Shopify, en orden. */
export const VALENTINE_BOUQUETS: { handle: string; en: string; es: string }[] = [
  { handle: "scarlet-devotion", es: "Para decirlo sin rodeos.", en: "For saying it without holding back." },
  { handle: "midnight-amour", es: "Para un amor que no sabe hablar bajito.", en: "For a love that was never quiet." },
  { handle: "timeless-romance", es: "Para los que se casaron y siguen de novios.", en: "For couples who got married and never stopped dating." },
  { handle: "crimson-and-ivory", es: "Para la pregunta que llevas semanas ensayando.", en: "For the question you've been rehearsing for weeks." },
  { handle: "noir-romance", es: "Para la cena que llevan meses dejando para después.", en: "For the dinner you two have been putting off for months." },
  { handle: "rose-harmony", es: "Para quien conoce todos tus defectos y sigue ahí.", en: "For the one who knows all your flaws and stays." },
  { handle: "amore-trio", es: "Para el primer San Valentín juntos.", en: "For your first Valentine's Day together." },
  { handle: "eternal-grace", es: "Para quien dice que el rojo es demasiado.", en: "For the one who thinks red is too much." },
];

type Faq = { q: string; a: string };
interface Copy {
  seoTitle: string;
  seoDescription: string;
  h1: string;
  short: string;
  hook: string;
  hookLine: string;
  intro: string;
  notice: Record<ValentinePhase, { main: string; detail: string }>;
  gridTitle: string;
  chooseTitle: string;
  choose: string;
  messageTitle: string;
  message: string;
  deliveryTitle: string;
  delivery: string;
  faqTitle: string;
  datedFaqs: Faq[];
  faqs: Faq[];
}

export const VALENTINE_COPY: Record<"en" | "es", Copy> = {
  en: {
    seoTitle: "Valentine's Day Flowers Miami | Rose Bouquets – Amorelia",
    seoDescription:
      "Valentine's Day flowers in Miami: rose bouquets handmade in our studio, up to 300 roses, with your message on the card. Home delivery or free pickup.",
    h1: "Valentine's Day Flowers in Miami",
    short: "Valentine's Day",
    hook: "Every love has its bouquet.",
    hookLine: "Find yours.",
    intro:
      "The one that's just beginning. The one that's thirty years in. The kind you shout about and the kind you whisper. For each of them, we make a rose bouquet by hand in Miami.",
    notice: {
      early: {
        main: "Order by Thursday, February 11 at 12 PM",
        detail: "In 2027, Valentine's Day falls on a Sunday, and we will be open: delivery and pickup from 9 AM to 4 PM.",
      },
      season: {
        main: "Order by Thursday, February 11 at 12 PM",
        detail: "Valentine's Day is on a Sunday this year, and we are open: delivery and pickup from 9 AM to 4 PM.",
      },
      closed: {
        main: "Valentine's Day orders are now closed",
        detail: "You can still order: new bouquets are delivered or picked up from Monday, February 15 at 10 AM.",
      },
      after: {
        main: "Roses for the one you love, any day of the year",
        detail: "Order before 3 PM, Monday to Saturday, for same-day delivery in Miami.",
      },
    },
    gridTitle: "Valentine's Day rose bouquets",
    chooseTitle: "How many roses?",
    choose:
      "You choose the size, up to 300 roses. The photos show 75. Most bouquets start at 50, and three-color bouquets start at 75.",
    messageTitle: "Not sure what to write on the card?",
    message:
      "Start with the thing you're usually too shy to say. Add a card to your order, write it your way, and we will copy it by hand.",
    deliveryTitle: "Flower delivery in Miami, or pick them up",
    delivery:
      "We deliver up to 90 miles from our studio. Delivery starts at $25 and the exact price appears when you enter the address. Pickup at 7257 NW 12th St, Miami, is free. The rest of the year, we offer same-day delivery when you order before 3 PM, Monday to Saturday.",
    faqTitle: "Valentine's Day questions",
    datedFaqs: [
      {
        q: "When is the last day to order for Valentine's Day 2027?",
        a: "Thursday, February 11 at 12 PM, Miami time. Orders placed after that are delivered or picked up from Monday, February 15 at 10 AM.",
      },
      {
        q: "Do you deliver on Sunday, February 14?",
        a: "Yes. We are normally closed on Sundays, but on February 14, 2027 we deliver from 9 AM to 4 PM. You can also pick up your bouquet during those hours.",
      },
    ],
    faqs: [
      {
        q: "How much does a Valentine's Day rose bouquet cost?",
        a: "It depends on the color and the number of roses. Each bouquet above shows its starting price, and you will see the total before you pay.",
      },
      {
        q: "Can I send 100 red roses?",
        a: "Yes. Choose Scarlet Devotion and select 100 roses. It is available with up to 300.",
      },
      {
        q: "Do you decorate rooms for Valentine's Day?",
        a: "We decorate hotel rooms, homes and apartments in Miami and nearby cities. Message us on WhatsApp with your date and address, and we will confirm availability.",
      },
    ],
  },
  es: {
    seoTitle: "Flores para San Valentín en Miami | Ramos de Rosas – Amorelia",
    seoDescription:
      "Flores para San Valentín en Miami: ramos de rosas hechos a mano, hasta 300 rosas, con tu mensaje en la tarjeta. Entrega a domicilio o recogida gratis.",
    h1: "Flores para San Valentín en Miami",
    short: "San Valentín",
    hook: "Cada amor tiene su ramo.",
    hookLine: "Encuentra el tuyo.",
    intro:
      "El que apenas empieza. El que lleva treinta años. El que se grita y el que se dice bajito. Para cada uno hacemos a mano un ramo de rosas en Miami.",
    notice: {
      early: {
        main: "Pide antes del jueves 11 de febrero a las 12 PM",
        detail: "En 2027, San Valentín cae en domingo y sí trabajamos: entrega y recogida de 9 AM a 4 PM.",
      },
      season: {
        main: "Pide antes del jueves 11 de febrero a las 12 PM",
        detail: "Este año San Valentín cae en domingo y sí trabajamos: entrega y recogida de 9 AM a 4 PM.",
      },
      closed: {
        main: "Ya cerramos los pedidos para San Valentín",
        detail: "Todavía puedes pedir: los nuevos ramos se entregan o recogen desde el lunes 15 de febrero a las 10 AM.",
      },
      after: {
        main: "Rosas para quien más quieres, cualquier día del año",
        detail: "Pide antes de las 3 PM, de lunes a sábado, y las entregamos el mismo día en Miami.",
      },
    },
    gridTitle: "Ramos de rosas para San Valentín",
    chooseTitle: "¿Cuántas rosas?",
    choose:
      "Tú eliges el tamaño, hasta 300 rosas. En las fotos ves 75. La mayoría de los ramos empieza en 50 y los de tres colores, en 75.",
    messageTitle: "¿No sabes qué escribir en la tarjeta?",
    message:
      "Empieza por eso que casi nunca le dices porque te da pena. Añade la tarjeta a tu pedido, escríbelo a tu manera y nosotros lo copiamos a mano.",
    deliveryTitle: "Flores a domicilio en Miami o recogida en el estudio",
    delivery:
      "Entregamos hasta a 90 millas de nuestro estudio. La entrega cuesta desde $25 y ves el precio exacto al escribir la dirección. Recoger en 7257 NW 12th St, Miami, es gratis. El resto del año hay entrega el mismo día si pides antes de las 3 p. m., de lunes a sábado.",
    faqTitle: "Preguntas sobre San Valentín",
    datedFaqs: [
      {
        q: "¿Hasta cuándo puedo pedir flores para San Valentín 2027?",
        a: "Hasta el jueves 11 de febrero a las 12 PM, hora de Miami. Los pedidos posteriores se entregan o recogen desde el lunes 15 de febrero a las 10 AM.",
      },
      {
        q: "¿Entregan el domingo 14 de febrero?",
        a: "Sí. Los domingos solemos cerrar, pero el 14 de febrero de 2027 entregamos de 9 AM a 4 PM. En ese mismo horario puedes recoger tu ramo.",
      },
    ],
    faqs: [
      {
        q: "¿Cuánto cuesta un ramo de rosas para San Valentín?",
        a: "Depende del color y de la cantidad de rosas. Cada ramo de esta página muestra su precio inicial, y ves el total antes de pagar.",
      },
      {
        q: "¿Puedo enviar 100 rosas rojas?",
        a: "Sí. Elige Scarlet Devotion y selecciona 100 rosas. Está disponible hasta con 300.",
      },
      {
        q: "¿Decoran habitaciones para San Valentín?",
        a: "Decoramos habitaciones de hotel, casas y apartamentos en Miami y ciudades cercanas. Escríbenos por WhatsApp con la fecha y la dirección, y te confirmamos disponibilidad.",
      },
    ],
  },
};
