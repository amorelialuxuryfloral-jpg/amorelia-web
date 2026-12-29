/**
 * Horario de fiestas (reglas de Diego, 22-dic-2026). Siempre en hora de Miami.
 *  · 24 y 31 de diciembre: la tienda cierra a las 2:00 PM.
 *  · 25 de diciembre y 1 de enero: tienda cerrada; SOLO entrega a domicilio y
 *    SOLO para pedidos hechos antes de las 12:00 PM de la víspera.
 *    Entregas de 11:00 AM a 4:00 PM, no más.
 *  · Se retoma el 26 de diciembre y el 2 de enero a las 8:00 AM.
 * Para otro año: añadir una fila a HOLIDAYS.
 *
 * San Valentín 2027 (reglas de Diego, 28-dic-2026):
 *  · El domingo 14 de febrero SÍ se trabaja: entrega y recogida de 9 AM a 4 PM.
 *  · Pedidos hasta el jueves 11 a las 12:00 PM. Después se siguen recibiendo,
 *    pero con entrega o recogida desde el lunes 15 a las 10:00 AM.
 * Para otro año: cambiar las fechas de VALENTINE.
 */
import { getMiamiTime, miamiHourNow, todayStringInMiami } from "@/lib/miamiTime";

type Lang = "en" | "es";
type Method = "pickup" | "delivery";

interface Holiday {
  eve: string;
  closed: string;
  reopen: string;
  label: Record<Lang, { eve: string; closed: string; closedShort: string; reopen: string }>;
}

const EVE_CLOSE_HOUR = 14;
const EVE_ORDER_CUTOFF = 12;
const HOLIDAY_OPEN_HOUR = 11;
const HOLIDAY_CLOSE_HOUR = 16;

const HOLIDAYS: Holiday[] = [
  {
    eve: "2026-12-24",
    closed: "2026-12-25",
    reopen: "2026-12-26",
    label: {
      es: { eve: "24 de diciembre", closed: "25 de diciembre", closedShort: "el 25", reopen: "26 de diciembre" },
      en: { eve: "December 24", closed: "December 25", closedShort: "Dec 25", reopen: "December 26" },
    },
  },
  {
    eve: "2026-12-31",
    closed: "2027-01-01",
    reopen: "2027-01-02",
    label: {
      es: { eve: "31 de diciembre", closed: "1 de enero", closedShort: "el 1 de enero", reopen: "2 de enero" },
      en: { eve: "December 31", closed: "January 1", closedShort: "Jan 1", reopen: "January 2" },
    },
  },
];

const VALENTINE = {
  noticeFrom: "2027-01-15",
  barFrom: "2027-02-01",
  cutoffDay: "2027-02-11",
  cutoffHour: 12,
  day: "2027-02-14",
  openHour: 9,
  closeHour: 16,
  resume: "2027-02-15",
  resumeHour: 10,
};

/** ¿Ya cerraron los pedidos de San Valentín? (jueves 12 PM → domingo 14) */
export const isValentineCutoffPassed = () => {
  const today = todayStringInMiami();
  return (
    today <= VALENTINE.day &&
    (today > VALENTINE.cutoffDay || (today === VALENTINE.cutoffDay && miamiHourNow() >= VALENTINE.cutoffHour))
  );
};

/** Primer día en que FedEx puede recoger pedidos nuevos tras ese cierre. */
export const valentineShipFloorISO = (): string | null => (isValentineCutoffPassed() ? VALENTINE.resume : null);

/** Domingo cerrado, salvo el 14 de febrero de 2027. */
export const isClosedSunday = (date: Date) => date.getDay() === 0 && toISO(date) !== VALENTINE.day;

export const toISO = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

/** ¿Aún se aceptan pedidos para el día festivo? (antes de las 12 PM de la víspera) */
const orderWindowOpen = (h: Holiday) => {
  const today = todayStringInMiami();
  return today < h.eve || (today === h.eve && miamiHourNow() < EVE_ORDER_CUTOFF);
};

/** Tienda cerrada todo el día (para envíos FedEx: ese día no se despacha). */
export const isStoreClosedISO = (iso: string) => HOLIDAYS.some((h) => h.closed === iso);

/** Última hora del día: 2 PM en vísperas, 4 PM en festivos, 5 PM los sábados, 7 PM el resto. */
export const closeHourFor = (date: Date) => {
  const iso = toISO(date);
  if (HOLIDAYS.some((h) => h.eve === iso)) return EVE_CLOSE_HOUR;
  if (isStoreClosedISO(iso)) return HOLIDAY_CLOSE_HOUR;
  if (iso === VALENTINE.day) return VALENTINE.closeHour;
  return date.getDay() === 6 ? 17 : 19;
};

/** Primera hora: 11 AM en festivos, 9 AM el 14 de febrero, 10 AM el resto (9:30 AM si se recoge). */
export const openHourFor = (date: Date, method: Method = "delivery") => {
  const iso = toISO(date);
  if (isStoreClosedISO(iso)) return HOLIDAY_OPEN_HOUR;
  if (iso === VALENTINE.day) return VALENTINE.openHour;
  if (iso === VALENTINE.resume) return VALENTINE.resumeHour;
  return method === "pickup" ? 9.5 : 10;
};

/** ¿El festivo impide elegir esta fecha? */
export function isHolidayBlocked(date: Date, method: Method, fedex = false): boolean {
  const iso = toISO(date);
  // Pedidos de San Valentín cerrados: lo nuevo, desde el lunes 15 (FedEx, desde el martes 16).
  if (isValentineCutoffPassed() && (iso < VALENTINE.resume || (fedex && iso === VALENTINE.resume))) return true;
  if (fedex && iso === VALENTINE.day) return true;
  // FedEx sale el día anterior y no entrega en festivo.
  if (fedex) return HOLIDAYS.some((h) => iso === h.closed || iso === h.reopen);
  const h = HOLIDAYS.find((x) => x.closed === iso);
  return !!h && (method === "pickup" || !orderWindowOpen(h));
}

const hour24 = (label: string): number | null => {
  const m = label.match(/^(\d+):(\d+)\s*(AM|PM)$/i);
  if (!m) return null;
  return (parseInt(m[1]) % 12) + (/pm/i.test(m[3]) ? 12 : 0) + parseInt(m[2]) / 60;
};

/**
 * Última comprobación al agregar y al pagar: el carrito puede llevar horas
 * abierto y la fecha elegida ya no ser posible.
 */
export function isSlotStillValid(
  dateStr: string,
  hour: string,
  method: Method,
  fedex = false,
): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return true;
  const today = todayStringInMiami();
  if (dateStr < today) return false;
  const date = new Date(`${dateStr}T00:00:00`);
  if (isHolidayBlocked(date, method, fedex)) return false;
  if (fedex) return true;
  const h = hour24(hour);
  if (h === null) return true;
  if (h > closeHourFor(date) || h < openHourFor(date, method)) return false;
  return !(dateStr === today && h <= miamiHourNow());
}

export const slotExpiredMessage = (language: Lang) =>
  language === "es"
    ? "Esa fecha u hora ya no está disponible. Elige otra en la página del ramo."
    : "That date or time is no longer available. Please choose another one on the bouquet page.";

/** Aviso junto al calendario, desde el 18 de diciembre hasta que pase cada fiesta. */
export function holidayNotice(language: Lang): { main: string; detail: string } | null {
  const today = todayStringInMiami();
  if (today >= VALENTINE.noticeFrom && today <= VALENTINE.day) {
    if (isValentineCutoffPassed()) {
      return language === "es"
        ? {
            main: "Ya cerramos los pedidos para San Valentín.",
            detail: "Puedes pedir ahora: los nuevos pedidos se entregan o recogen desde el lunes 15 de febrero a las 10:00 AM.",
          }
        : {
            main: "Valentine's Day orders are now closed.",
            detail: "You can still order now: new orders are delivered or picked up from Monday, February 15 at 10:00 AM.",
          };
    }
    return language === "es"
      ? {
          main: "San Valentín: pide antes del jueves 11 de febrero a las 12:00 PM.",
          detail: "El domingo 14 de febrero sí trabajamos: entrega a domicilio y recogida de 9:00 AM a 4:00 PM. Lo que pidas después del jueves a las 12:00 PM se entrega desde el lunes 15 a las 10:00 AM.",
        }
      : {
          main: "Valentine's Day: order by Thursday, February 11 at 12:00 PM.",
          detail: "We are open on Sunday, February 14: delivery and pickup from 9:00 AM to 4:00 PM. Orders placed after Thursday at 12:00 PM are delivered from Monday, February 15 at 10:00 AM.",
        };
  }
  const h = HOLIDAYS.find((x) => today <= x.closed);
  if (!h || today < "2026-12-18") return null;
  const l = h.label[language];
  const es = language === "es";
  if (orderWindowOpen(h)) {
    return es
      ? {
          main: `${l.closed}: SOLO DELIVERY (entrega a domicilio), de 11:00 AM a 4:00 PM. No hay recogida en tienda.`,
          detail: `Confirma tu pedido a más tardar un día antes: el ${l.eve}, antes de las 12:00 PM. La tienda cierra ese día a las 2:00 PM y abre el ${l.reopen} a las 8:00 AM.`,
        }
      : {
          main: `${l.closed}: DELIVERY ONLY, 11:00 AM to 4:00 PM. No store pickup.`,
          detail: `Confirm your order at least one day before: by 12:00 PM on ${l.eve}. The store closes that day at 2:00 PM and reopens on ${l.reopen} at 8:00 AM.`,
        };
  }
  return es
    ? { main: `Ya cerramos los pedidos para el ${l.closed}.`, detail: `La tienda abre el ${l.reopen} a las 8:00 AM.` }
    : { main: `Orders for ${l.closed} are now closed.`, detail: `The store reopens on ${l.reopen} at 8:00 AM.` };
}

/** Del 1 de febrero al cierre de pedidos: la barra anuncia San Valentín y enlaza a su página. */
export const isValentineBar = () => {
  const today = todayStringInMiami();
  return today >= VALENTINE.barFrom && today <= VALENTINE.cutoffDay && !isValentineCutoffPassed();
};

/** Mensaje de la barra superior en víspera y festivo (null = mensaje normal). */
export function holidayBarMessage(language: Lang): string | null {
  const today = todayStringInMiami();
  if (isValentineCutoffPassed()) {
    return language === "es" ? "Entrega desde el lunes 15 - Pide ahora" : "Delivery from Monday, Feb 15 - Order now";
  }
  if (isValentineBar()) {
    return language === "es"
      ? "San Valentín - Pide antes del jueves 11, 12PM"
      : "Valentine's Day - Order by Thu, Feb 11, 12PM";
  }
  const h = HOLIDAYS.find((x) => today === x.eve || today === x.closed);
  if (!h) return null;
  const l = h.label[language];
  if (today === h.eve && getMiamiTime().hours < EVE_ORDER_CUTOFF) {
    return language === "es"
      ? `Entrega hoy y ${l.closedShort} - Pide antes de las 12PM`
      : `Delivery today & ${l.closedShort} - Order before 12PM`;
  }
  return language === "es"
    ? `Entrega el ${l.reopen} - Pide ahora`
    : `Delivery on ${l.reopen} - Order now`;
}

/** Temporada para la página y el acceso del inicio (se calcula en el servidor). */
export type ValentinePhase = "early" | "season" | "closed" | "after";
export const valentinePhase = (): ValentinePhase => {
  const today = todayStringInMiami();
  if (today > VALENTINE.day) return "after";
  if (isValentineCutoffPassed()) return "closed";
  return today >= VALENTINE.noticeFrom ? "season" : "early";
};
