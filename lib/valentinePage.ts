/**
 * Página de San Valentín (28-dic-2026). Datos confirmados por Diego: se trabaja
 * el domingo 14-feb-2027 de 9 AM a 4 PM, pedidos hasta el jueves 11 a las 12 PM.
 * Las fechas viven en lib/holidayHours.ts; si cambian allí, cambiarlas aquí.
 * Después del 14 de febrero la página deja de mostrar las fechas de 2027 sola.
 */
import type { ValentinePhase } from "@/lib/holidayHours";

export const VALENTINE_PATH = { en: "/collections/valentines-flowers", es: "/collections/flores-san-valentin" };

/** Handles reales de Shopify, en el orden en que se muestran. */
export const VALENTINE_BOUQUETS = [
  "scarlet-devotion",
  "timeless-romance",
  "crimson-and-ivory",
  "amore-trio",
  "fuchsia-glow",
  "blush-petals",
  "eternal-grace",
  "regal-romance",
];

type Faq = { q: string; a: string };
interface Copy {
  seoTitle: string;
  seoDescription: string;
  h1: string;
  short: string;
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
    intro:
      "The doorbell rings, and there are the roses you picked out for them. Our Valentine's Day bouquets are made by hand in our Miami studio in the colors they love. You choose the size, up to 300 roses, and the words on the card.",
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
    chooseTitle: "Red roses, or their favorite color?",
    choose:
      "Red is the classic, and Scarlet Devotion is nothing but red roses. If you want to say it another way, mix red with light pink or white, or go all in on hot pink. The photos show 75 roses; most bouquets start at 50 and three-color bouquets start at 75.",
    messageTitle: "What will the card say?",
    message:
      "It doesn't have to be a poem. A private joke or the date you met is enough. Add a card to your bouquet, write your message when you order, and we will copy it by hand.",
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
    intro:
      "Suena el timbre, abre la puerta y ahí están las rosas que elegiste pensando en esa persona. Hacemos a mano cada ramo de San Valentín en nuestro estudio de Miami en los colores que más le gustan. Tú eliges el tamaño, hasta 300 rosas, y las palabras de la tarjeta.",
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
    chooseTitle: "¿Rosas rojas o su color favorito?",
    choose:
      "El rojo es el clásico, y Scarlet Devotion lleva solo rosas rojas. Si quieres decirlo de otra manera, combina el rojo con rosado claro o blanco, o elige un fucsia lleno de energía. En las fotos ves 75 rosas; la mayoría de los ramos empieza en 50 y los de tres colores, en 75.",
    messageTitle: "¿Qué va a decir la tarjeta?",
    message:
      "No hace falta un poema. Basta una broma que solo ustedes entienden o la fecha en que se conocieron. Añade la tarjeta a tu ramo, escribe el mensaje al hacer el pedido y nosotros lo copiamos a mano.",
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
