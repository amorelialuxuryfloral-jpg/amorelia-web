"use client";

import { useCallback, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { handleFromSlug } from "@/lib/bouquetSlugs";
import { trackMetaEvent } from "@/lib/metaPixel";
import type { Language } from "@/i18n";

/**
 * WhatsApp button + welcome card (approved by Diego, 09-dic-2026: options
 * "A + B" — pill button with text, AMORELIA green + gold).
 *
 *  - Pill "¿Te ayudamos?" bottom-right. Tapping it opens a small card INSIDE
 *    the page (logo, brand, status, welcome bubble, hours). Only "Iniciar chat"
 *    leaves for WhatsApp, with the message already written. Never opens alone.
 *  - On a bouquet page the bubble and the WhatsApp message name that bouquet.
 *  - Hours (Miami time): Mon–Fri 8:00–19:00, Sat 8:00–17:00, Sun closed.
 *    Status line never promises an instant reply.
 *  - Sits above the mobile bottom nav and, on bouquet pages, above the sticky
 *    "Order now" bar. Hours are computed after mount (no SSR mismatch).
 *  - Diego's photo will replace the logo in a later package.
 */

const WHATSAPP_NUMBER = "17864948647";
const LOGO = "/amorelia-logo.webp";

type Status = "open" | "later-today" | "monday";

const whatsappStatus = (now: Date): Status => {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/New_York",
    weekday: "short",
    hour: "numeric",
    minute: "numeric",
    hourCycle: "h23",
  }).formatToParts(now);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  const day = get("weekday");
  const minutes = parseInt(get("hour"), 10) * 60 + parseInt(get("minute"), 10);
  const OPEN = 8 * 60;
  if (["Mon", "Tue", "Wed", "Thu", "Fri"].includes(day)) {
    return minutes >= OPEN && minutes < 19 * 60 ? "open" : "later-today";
  }
  if (day === "Sat") {
    if (minutes < OPEN) return "later-today";
    return minutes < 17 * 60 ? "open" : "monday";
  }
  return "monday";
};

const texts = {
  es: {
    pill: "¿Te ayudamos?",
    open: "Abrir chat de WhatsApp",
    brand: "Amorelia Luxury Floral Gifts",
    statusOpen: "Atención por WhatsApp",
    statusLater: "Fuera de horario · te respondemos desde las 8 a. m.",
    statusMonday: "Fuera de horario · te respondemos el lunes desde las 8 a. m.",
    bubbleGeneral: "Hola, ¿en qué ramo estás pensando? Escríbenos y te ayudamos a elegir el regalo perfecto.",
    bubbleBouquet: (n: string) => `Hola, ¿te gusta ${n}? Escríbenos y te ayudamos a elegir el tamaño y la entrega.`,
    hours: "Atención: lunes a viernes 8 a. m.–7 p. m. · sábado 8 a. m.–5 p. m.",
    start: "Iniciar chat",
    foot: "Se abrirá WhatsApp con tu mensaje listo",
    close: "Cerrar",
    msgGeneral: "Hola, quiero hacer un pedido en AMORELIA",
    msgBouquet: (n: string) => `Hola, me interesa el ramo ${n}`,
  },
  en: {
    pill: "Need help?",
    open: "Open WhatsApp chat",
    brand: "Amorelia Luxury Floral Gifts",
    statusOpen: "WhatsApp support",
    statusLater: "Closed now · we'll reply from 8 AM",
    statusMonday: "Closed now · we'll reply on Monday from 8 AM",
    bubbleGeneral: "Hi! Which bouquet are you thinking of? Message us and we'll help you choose the perfect gift.",
    bubbleBouquet: (n: string) => `Hi! Do you like ${n}? Message us and we'll help you choose the size and delivery.`,
    hours: "Hours: Mon–Fri 8 AM–7 PM · Sat 8 AM–5 PM",
    start: "Start chat",
    foot: "WhatsApp will open with your message ready",
    close: "Close",
    msgGeneral: "Hi, I'd like to place an order with AMORELIA",
    msgBouquet: (n: string) => `Hi, I'm interested in the ${n} bouquet`,
  },
};

const WaIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 32 32" aria-hidden="true" className={className} fill="#E9D9A6">
    <path d="M16 3C8.8 3 3 8.7 3 15.8c0 2.5.7 4.9 2 7L3 29l6.4-2c2 1.1 4.3 1.7 6.6 1.7 7.2 0 13-5.7 13-12.8S23.2 3 16 3zm0 23.4c-2.1 0-4.1-.6-5.9-1.7l-.4-.3-3.8 1.2 1.2-3.7-.3-.4c-1.2-1.8-1.9-3.9-1.9-6 0-5.9 4.9-10.7 11-10.7s11 4.8 11 10.7-4.9 10.9-10.9 10.9zm6-8c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7.1c-.3-.2-1.4-.5-2.6-1.6-1-.9-1.6-1.9-1.8-2.2s0-.5.1-.6l.5-.6c.2-.2.2-.4.3-.6s0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4s-1.2 1.1-1.2 2.7 1.2 3.1 1.4 3.4c.2.2 2.4 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.9-.8 2.2-1.5.3-.7.3-1.4.2-1.5-.1-.2-.3-.3-.7-.4z" />
  </svg>
);

const WhatsAppButton = ({ language = "en" }: { language?: Language }) => {
  const tx = language === "es" ? texts.es : texts.en;
  const pathname = usePathname() || "/";
  const [status, setStatus] = useState<Status>("open");
  const [open, setOpen] = useState(false);
  const [bouquetName, setBouquetName] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  const segs = pathname.split("/").filter(Boolean);
  const i = segs.indexOf("bouquets");
  const isBouquetPage = i >= 0 && segs.length === i + 2 && !!handleFromSlug(segs[i + 1]);

  useEffect(() => {
    const update = () => setStatus(whatsappStatus(new Date()));
    update();
    const id = window.setInterval(update, 60_000);
    return () => window.clearInterval(id);
  }, []);

  // Phones: once the visitor scrolls, only the round icon stays, so the pill
  // never covers sizes, prices or buttons (28-dic-2026, Diego).
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 200);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the card when the customer moves to another page.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const toggle = useCallback(() => {
    if (!open) {
      const name = isBouquetPage ? document.querySelector("h1")?.textContent?.trim() || null : null;
      setBouquetName(name);
      const gtag = (window as unknown as { gtag?: (...a: unknown[]) => void }).gtag;
      gtag?.("event", "whatsapp_open", { page_path: pathname });
    }
    setOpen(!open);
  }, [open, isBouquetPage, pathname]);

  const message = bouquetName ? tx.msgBouquet(bouquetName) : tx.msgGeneral;
  const waHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  const onStart = () => {
    trackMetaEvent("Contact", { content_name: bouquetName ? "whatsapp_bouquet" : "whatsapp_general" });
    const gtag = (window as unknown as { gtag?: (...a: unknown[]) => void }).gtag;
    gtag?.("event", "whatsapp_click", { page_path: pathname });
  };

  const statusText = status === "open" ? tx.statusOpen : status === "monday" ? tx.statusMonday : tx.statusLater;

  const compact = scrolled || isBouquetPage;

  // Mobile: above the bottom nav; bouquet pages: above the sticky Order bar.
  const btnPos = isBouquetPage ? "bottom-[84px] md:bottom-[92px]" : "bottom-[76px] md:bottom-6";
  const cardPos = isBouquetPage ? "bottom-[144px] md:bottom-[160px]" : "bottom-[136px] md:bottom-[92px]";

  return (
    <>
      {open && (
        <div
          role="dialog"
          aria-label={tx.brand}
          className={`fixed right-4 md:right-6 z-[46] w-[min(330px,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-gold/60 bg-[#FAF8F2] shadow-[0_14px_38px_rgba(0,0,0,0.30)] ${cardPos}`}
        >
          <div className="relative flex items-center gap-3 bg-primary px-4 py-3.5 text-primary-foreground">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full border border-gold bg-white">
              <img src={LOGO} alt="" width={46} height={17} className="w-11" />
            </div>
            <div className="min-w-0 pr-5">
              <p className="font-display text-[15px] leading-tight">{tx.brand}</p>
              <p className="mt-1 flex items-center gap-1.5 font-body text-[11.5px] leading-snug text-primary-foreground/80">
                <span className={`inline-block h-2 w-2 shrink-0 rounded-full ${status === "open" ? "bg-[#7bd389]" : "bg-gold"}`} />
                {statusText}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label={tx.close}
              className="absolute right-3 top-2.5 text-lg leading-none text-primary-foreground/70 hover:text-primary-foreground"
            >
              ×
            </button>
          </div>
          <div className="px-4 pb-1 pt-4">
            <div className="max-w-[260px] rounded-[4px_14px_14px_14px] border border-[#ece6d6] bg-white px-3.5 py-3 font-body text-[13.5px] leading-relaxed text-foreground shadow-sm">
              {bouquetName ? tx.bubbleBouquet(bouquetName) : tx.bubbleGeneral}
              <span className="mt-1.5 block text-right text-[10.5px] text-muted-foreground">AMORELIA</span>
            </div>
            <p className="mx-0.5 mt-3 font-body text-[11.5px] leading-snug text-muted-foreground">{tx.hours}</p>
          </div>
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onStart}
            className="mx-4 mb-2 mt-3.5 flex items-center justify-center gap-2 rounded-full border border-gold bg-primary px-4 py-3 font-body text-[13px] font-bold uppercase tracking-[0.06em] text-primary-foreground transition-opacity hover:opacity-90"
          >
            <WaIcon className="h-[18px] w-[18px]" />
            {tx.start}
          </a>
          <p className="mb-3 text-center font-body text-[10.5px] text-muted-foreground">{tx.foot}</p>
        </div>
      )}

      <button
        type="button"
        onClick={toggle}
        aria-expanded={open}
        aria-label={open ? tx.close : tx.open}
        className={`fixed right-4 md:right-6 z-[45] flex items-center rounded-full border-2 border-gold bg-primary text-primary-foreground shadow-[0_6px_16px_rgba(0,0,0,0.28)] transition-transform hover:scale-[1.03] ${btnPos} ${
          open
            ? "h-12 w-12 justify-center md:h-14 md:w-14"
            : compact
              ? "p-1 md:gap-2 md:py-1.5 md:pl-1.5 md:pr-5"
              : "gap-2 py-1.5 pl-1.5 pr-4 md:pr-5"
        }`}
      >
        {open ? (
          <span aria-hidden="true" className="text-2xl leading-none text-[#E9D9A6]">×</span>
        ) : (
          <>
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#E9D9A6]/10 md:h-10 md:w-10">
              <WaIcon className="h-[22px] w-[22px] md:h-6 md:w-6" />
            </span>
            <span className={`whitespace-nowrap font-body text-[13px] font-bold tracking-[0.02em] md:inline md:text-sm ${compact ? "hidden" : ""}`}>{tx.pill}</span>
          </>
        )}
      </button>
    </>
  );
};

export default WhatsAppButton;
