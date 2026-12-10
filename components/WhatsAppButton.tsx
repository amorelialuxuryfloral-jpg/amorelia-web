"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { handleFromSlug } from "@/lib/bouquetSlugs";
import { trackMetaEvent } from "@/lib/metaPixel";
import type { Language } from "@/i18n";

/**
 * Floating WhatsApp button (option B approved by Diego, 09-dic-2026):
 * AMORELIA green with a gold border, bottom-right on every page.
 *
 *  - Opens wa.me/17864948647 with a prefilled message: on a bouquet page it
 *    names the bouquet the customer is looking at; elsewhere a general one.
 *  - Outside WhatsApp hours (Miami time) a small closable note says when we
 *    reply: Mon–Fri 8:00–19:30, Sat 8:00–17:00, Sun closed.
 *  - Sits above the mobile bottom nav (md:hidden, ~60px) and, on bouquet
 *    pages, above the sticky "Order now" bar (all screen sizes).
 *  - Hours are computed in the browser after mount (no SSR mismatch).
 */

const WHATSAPP_NUMBER = "17864948647";
const NOTE_CLOSED_KEY = "amorelia-wa-note-closed";

type Status = "open" | "later-today" | "monday";

// Current Miami time → open / closed (reply later today or tomorrow) / reply Monday.
const whatsappStatus = (now: Date): Status => {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/New_York",
    weekday: "short",
    hour: "numeric",
    minute: "numeric",
    hourCycle: "h23",
  }).formatToParts(now);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  const day = get("weekday"); // Mon..Sun
  const minutes = parseInt(get("hour"), 10) * 60 + parseInt(get("minute"), 10);
  const OPEN = 8 * 60;
  const isWeekday = ["Mon", "Tue", "Wed", "Thu", "Fri"].includes(day);

  if (isWeekday) {
    if (minutes >= OPEN && minutes < 19 * 60 + 30) return "open";
    return "later-today"; // before 8 → today 8 AM; after 7:30 PM → next day 8 AM (Fri → Sat 8 AM)
  }
  if (day === "Sat") {
    if (minutes < OPEN) return "later-today";
    if (minutes < 17 * 60) return "open";
    return "monday";
  }
  return "monday"; // Sunday
};

const texts = {
  es: {
    label: "Escríbenos por WhatsApp",
    general: "Hola, quiero hacer un pedido en AMORELIA",
    bouquet: (name: string) => `Hola, me interesa el ramo ${name}`,
    closedTitle: "Fuera de horario.",
    laterToday: "Escríbenos y te respondemos desde las 8 a. m.",
    monday: "Escríbenos y te respondemos el lunes desde las 8 a. m.",
    close: "Cerrar aviso",
  },
  en: {
    label: "Message us on WhatsApp",
    general: "Hi, I'd like to place an order with AMORELIA",
    bouquet: (name: string) => `Hi, I'm interested in the ${name} bouquet`,
    closedTitle: "We're closed right now.",
    laterToday: "Message us and we'll reply from 8 AM.",
    monday: "Message us and we'll reply on Monday from 8 AM.",
    close: "Close note",
  },
};

const WhatsAppButton = ({ language = "en" }: { language?: Language }) => {
  const tx = language === "es" ? texts.es : texts.en;
  const pathname = usePathname() || "/";
  const [status, setStatus] = useState<Status>("open");
  const [noteClosed, setNoteClosed] = useState(true);

  // /bouquets/<slug> or /es/bouquets/<slug> that resolves to a real bouquet.
  const segs = pathname.split("/").filter(Boolean);
  const i = segs.indexOf("bouquets");
  const isBouquetPage = i >= 0 && segs.length === i + 2 && !!handleFromSlug(segs[i + 1]);

  useEffect(() => {
    const update = () => setStatus(whatsappStatus(new Date()));
    update();
    const id = window.setInterval(update, 60_000);
    try {
      setNoteClosed(sessionStorage.getItem(NOTE_CLOSED_KEY) === "1");
    } catch {
      setNoteClosed(false);
    }
    return () => window.clearInterval(id);
  }, []);

  const onClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    // Build the message at click time so it names the bouquet on screen.
    let text = tx.general;
    if (isBouquetPage) {
      const name = document.querySelector("h1")?.textContent?.trim();
      if (name) text = tx.bouquet(name);
    }
    e.currentTarget.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
    trackMetaEvent("Contact", { content_name: isBouquetPage ? "whatsapp_bouquet" : "whatsapp_general" });
    const gtag = (window as unknown as { gtag?: (...a: unknown[]) => void }).gtag;
    gtag?.("event", "whatsapp_click", { page_path: pathname });
  };

  const closeNote = () => {
    setNoteClosed(true);
    try {
      sessionStorage.setItem(NOTE_CLOSED_KEY, "1");
    } catch {
      /* ignore */
    }
  };

  // Mobile: above the bottom nav; bouquet pages: above the sticky Order bar.
  const position = isBouquetPage
    ? "bottom-[84px] md:bottom-[92px]"
    : "bottom-[76px] md:bottom-6";

  const showNote = status !== "open" && !noteClosed;

  return (
    <div className={`fixed right-4 md:right-6 z-[45] flex items-center gap-2 ${position}`}>
      {showNote && (
        <div
          role="status"
          className="relative max-w-[190px] rounded-2xl border border-gold bg-background px-3 py-2 pr-6 font-body text-[11px] leading-snug text-foreground shadow-lg"
        >
          <strong className="font-semibold text-primary">{tx.closedTitle}</strong>{" "}
          {status === "monday" ? tx.monday : tx.laterToday}
          <button
            type="button"
            onClick={closeNote}
            aria-label={tx.close}
            className="absolute right-1.5 top-1 text-muted-foreground hover:text-foreground"
          >
            ×
          </button>
        </div>
      )}
      <a
        href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(tx.general)}`}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onClick}
        aria-label={tx.label}
        title={tx.label}
        className="flex h-12 w-12 md:h-14 md:w-14 items-center justify-center rounded-full border-2 border-gold bg-primary shadow-[0_4px_12px_rgba(0,0,0,0.28)] transition-transform hover:scale-105"
      >
        <svg viewBox="0 0 32 32" aria-hidden="true" className="h-7 w-7 md:h-8 md:w-8" fill="#E9D9A6">
          <path d="M16 3C8.8 3 3 8.7 3 15.8c0 2.5.7 4.9 2 7L3 29l6.4-2c2 1.1 4.3 1.7 6.6 1.7 7.2 0 13-5.7 13-12.8S23.2 3 16 3zm0 23.4c-2.1 0-4.1-.6-5.9-1.7l-.4-.3-3.8 1.2 1.2-3.7-.3-.4c-1.2-1.8-1.9-3.9-1.9-6 0-5.9 4.9-10.7 11-10.7s11 4.8 11 10.7-4.9 10.9-10.9 10.9zm6-8c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7.1c-.3-.2-1.4-.5-2.6-1.6-1-.9-1.6-1.9-1.8-2.2s0-.5.1-.6l.5-.6c.2-.2.2-.4.3-.6s0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4s-1.2 1.1-1.2 2.7 1.2 3.1 1.4 3.4c.2.2 2.4 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.9-.8 2.2-1.5.3-.7.3-1.4.2-1.5-.1-.2-.3-.3-.7-.4z" />
        </svg>
      </a>
    </div>
  );
};

export default WhatsAppButton;
