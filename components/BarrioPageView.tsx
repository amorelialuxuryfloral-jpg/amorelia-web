import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MapPin, Clock, Store, MessageCircle } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { localBusinessSchema, faqSchema, breadcrumbSchema } from "@/components/JsonLd";
import { NAP_ADDRESS } from "@/lib/constants";
import { calculateDeliveryCost, formatDeliveryCost } from "@/lib/deliveryPricing";
import { BARRIO_PAGES, type BarrioPage } from "@/lib/barrioPages";
import { COLOR_COLLECTIONS } from "@/lib/colorCollections";
import { slugForHandle, slugEsForHandle } from "@/lib/bouquetSlugs";
import { fetchProductSummary, shopifyImageWidth } from "@/lib/shopify";
import { buildMetadata, BASE_URL } from "@/lib/seo";
import type { Language } from "@/i18n";

/**
 * Barrio delivery page (lib/barrioPages.ts). Server component; the delivery
 * price comes from calculateDeliveryCost(miles), so it always matches the
 * live calculator. FAQs use <details> (open/close without JS) and are also
 * emitted as FAQPage JSON-LD.
 */

const whatsappUrl = (text: string) => `https://wa.me/17864948647?text=${encodeURIComponent(text)}`;
const SLOGAN = "El arte de dar y recibir con amor";

const fill = (text: string, page: BarrioPage) =>
  text
    .replaceAll("{miles}", String(page.miles))
    .replaceAll("{price}", formatDeliveryCost(calculateDeliveryCost(page.miles)));

const pathFor = (page: BarrioPage, language: Language) =>
  language === "es" ? `/es/${page.slugEs}` : `/${page.slug}`;

export function barrioMetadata(page: BarrioPage, language: Language): Metadata {
  const copy = language === "es" ? page.es : page.en;
  return buildMetadata({
    title: fill(copy.seoTitle, page),
    description: fill(copy.seoDescription, page),
    path: `/${page.slug}`,
    pathEs: `/${page.slugEs}`,
    language,
  });
}

const L = {
  en: {
    home: "Home",
    priceLabel: "Delivery from",
    milesLabel: (m: number) => `${m} miles from our atelier`,
    cutoff: "Order before 3 PM",
    cutoffDetail: "Same-day, Mon–Sat",
    pickup: "Free pickup",
    priceLine: (miles: number, price: string) =>
      `We are about ${miles} miles away, so delivery starts at around ${price}. The exact price appears as soon as you enter the address.`,
    hours: "Mon–Fri 8 AM–7 PM · Sat 8 AM–5 PM · Sun closed · Every bouquet needs at least 2 hours of preparation.",
    notHome: "If the recipient isn't home, our driver calls you to arrange the delivery — so please include your phone number when you order.",
    deliveryTitle: (name: string) => `Delivery to ${name}: price and timing`,
    seeDelivery: "See delivery details",
    browseColor: "Or browse by color:",
    faqTitle: (name: string) => `${name} delivery FAQ`,
    nearbyTitle: "Nearby areas",
    viewBouquets: "View bouquets",
    whatsapp: "Message us on WhatsApp",
    from: "From",
    roomTitle: (name: string) => `Room decoration in ${name}`,
    roomText: (name: string) =>
      `Besides bouquets, we decorate rooms for any occasion — anniversaries, birthdays, proposals or a romantic surprise — in hotels, homes and apartments in ${name}. Tell us your idea on WhatsApp and we will plan it with you.`,
    roomCta: "Ask about room decoration",
    waBouquet: (name: string) => `Hi! I'd like a rose bouquet delivered in ${name}.`,
    waRoom: (name: string) => `Hi! I'd like information about room decoration in ${name}.`,
  },
  es: {
    home: "Inicio",
    priceLabel: "Entrega desde",
    milesLabel: (m: number) => `A ${m} millas de nuestro estudio`,
    cutoff: "Pide antes de las 3 PM",
    cutoffDetail: "El mismo día, lun–sáb",
    pickup: "Recogida gratis",
    priceLine: (miles: number, price: string) =>
      `Estamos a unas ${miles} millas, así que la entrega cuesta desde aprox. ${price}. El precio exacto aparece en cuanto escribes la dirección.`,
    hours: "Lun–vie 8 AM–7 PM · Sáb 8 AM–5 PM · Dom cerrado · Cada ramo necesita al menos 2 horas de preparación.",
    notHome: "Si la persona no está en casa, el repartidor te llama para coordinar la entrega; por eso, deja tu teléfono al hacer el pedido.",
    deliveryTitle: (name: string) => `Entrega en ${name}: precio y horario`,
    seeDelivery: "Ver detalles de entrega",
    browseColor: "O busca por color:",
    faqTitle: (name: string) => `Preguntas frecuentes sobre la entrega en ${name}`,
    nearbyTitle: "Barrios cercanos",
    viewBouquets: "Ver ramos",
    whatsapp: "Escríbenos por WhatsApp",
    from: "Desde",
    roomTitle: (name: string) => `Decoración de habitaciones en ${name}`,
    roomText: (name: string) =>
      `Además de ramos, decoramos habitaciones para cualquier ocasión (aniversarios, cumpleaños, pedidas de mano o una sorpresa romántica) en hoteles, casas y apartamentos de ${name}. Cuéntanos tu idea por WhatsApp y la preparamos contigo.`,
    roomCta: "Pregunta por la decoración",
    waBouquet: (name: string) => `Hola, quiero un ramo de rosas a domicilio en ${name}.`,
    waRoom: (name: string) => `Hola, quiero información sobre decoración de habitaciones en ${name}.`,
  },
};

export default async function BarrioPageView({ page, language }: { page: BarrioPage; language: Language }) {
  const isEs = language === "es";
  const copy = isEs ? page.es : page.en;
  const t = L[language];
  const price = formatDeliveryCost(calculateDeliveryCost(page.miles));
  const path = pathFor(page, language);
  const l = (p: string) => (isEs ? `/es${p}` : p);

  const products = await Promise.all(
    page.bouquets.map(async (handle) => {
      const live = await fetchProductSummary(handle);
      return {
        handle,
        title: live?.title ?? handle,
        image: live?.featuredImage?.url ? shopifyImageWidth(live.featuredImage.url, 480) : null,
        alt: live?.featuredImage?.altText ?? live?.title ?? handle,
        minPrice: live?.minPrice?.amount ? Math.round(Number(live.minPrice.amount)) : null,
        href: isEs ? `/es/bouquets/${slugEsForHandle(handle)}` : `/bouquets/${slugForHandle(handle)}`,
      };
    }),
  );

  const colors = page.colors
    .map((c) => COLOR_COLLECTIONS.find((cc) => cc.color === c))
    .filter((c): c is (typeof COLOR_COLLECTIONS)[number] => Boolean(c));

  const nearby = page.nearby
    .map((s) => BARRIO_PAGES.find((b) => b.slug === s))
    .filter((b): b is BarrioPage => Boolean(b));

  const faqs = copy.faqs.map((f) => ({ question: fill(f.q, page), answer: fill(f.a, page) }));

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: copy.h1,
    serviceType: "Flower delivery",
    provider: { "@id": "https://amorelialuxuryfloral.com/#localbusiness" },
    areaServed: { "@type": "Place", name: `${page.name}, FL` },
    url: `${BASE_URL}${path}`,
    offers: {
      "@type": "Offer",
      price: calculateDeliveryCost(page.miles).toFixed(2),
      priceCurrency: "USD",
      description: isEs ? "Precio de entrega aproximado" : "Approximate delivery price",
    },
  };

  return (
    <div className="min-h-screen bg-background">
      <JsonLd
        data={[
          localBusinessSchema(),
          serviceSchema,
          faqSchema(faqs),
          breadcrumbSchema([
            { name: t.home, url: `${BASE_URL}${isEs ? "/es" : ""}` },
            { name: copy.h1, url: `${BASE_URL}${path}` },
          ]),
        ]}
      />
      <div className="pt-28 md:pt-40 lg:pt-44 pb-16">
        <div className="container mx-auto px-6">
          <Breadcrumbs items={[{ label: t.home, to: isEs ? "/es" : "/" }, { label: page.name }]} />
          <div className="max-w-3xl mx-auto">
            <h1 className="font-title-retro text-3xl md:text-5xl text-primary mb-5">{copy.h1}</h1>
            <p className="text-foreground/80 font-body text-base md:text-lg leading-relaxed mb-8">{fill(copy.intro, page)}</p>

            {/* Key facts */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-12">
              <div className="flex items-center gap-3 p-4 bg-primary/5 rounded-lg">
                <MapPin className="w-5 h-5 text-primary shrink-0" />
                <div>
                  <p className="font-body text-xs text-muted-foreground">{t.priceLabel}</p>
                  <p className="font-body text-lg font-semibold text-foreground">≈ {price}</p>
                  <p className="font-body text-xs text-muted-foreground">{t.milesLabel(page.miles)}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 bg-primary/5 rounded-lg">
                <Clock className="w-5 h-5 text-primary shrink-0" />
                <div>
                  <p className="font-body text-sm font-semibold text-foreground">{t.cutoff}</p>
                  <p className="font-body text-xs text-muted-foreground">{t.cutoffDetail}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 bg-primary/5 rounded-lg">
                <Store className="w-5 h-5 text-primary shrink-0" />
                <div>
                  <p className="font-body text-sm font-semibold text-foreground">{t.pickup}</p>
                  <p className="font-body text-xs text-muted-foreground">{NAP_ADDRESS}</p>
                </div>
              </div>
            </div>

            {/* Delivery: price and timing */}
            <section className="mb-12">
              <h2 className="font-display text-2xl font-semibold text-foreground mb-3">{t.deliveryTitle(page.name)}</h2>
              <p className="font-body text-base text-foreground/80 leading-relaxed mb-2">{t.priceLine(page.miles, price)}</p>
              <p className="font-body text-base text-foreground/80 leading-relaxed mb-2">{fill(copy.deliveryNote, page)}</p>
              <p className="font-body text-base text-foreground/80 leading-relaxed mb-2">{t.notHome}</p>
              <p className="font-body text-sm text-muted-foreground mb-2">{t.hours}</p>
              <Link href={l("/delivery")} className="font-body text-sm text-primary hover:underline">
                {t.seeDelivery} →
              </Link>
            </section>

            {/* Bouquets */}
            <section className="mb-12">
              <h2 className="font-display text-2xl font-semibold text-foreground mb-4">{copy.bouquetsTitle}</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                {products.map((p) => (
                  <Link key={p.handle} href={p.href} className="group block">
                    <div className="aspect-square overflow-hidden rounded-md bg-muted mb-2">
                      {p.image ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={p.image}
                          alt={p.alt}
                          loading="lazy"
                          width={480}
                          height={480}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      ) : null}
                    </div>
                    <p className="font-display text-sm md:text-base text-foreground group-hover:text-primary">{p.title}</p>
                    {p.minPrice ? (
                      <p className="font-body text-xs text-muted-foreground">
                        {t.from} ${p.minPrice}
                      </p>
                    ) : null}
                  </Link>
                ))}
              </div>
              {colors.length > 0 && (
                <p className="font-body text-sm text-muted-foreground">
                  {t.browseColor}{" "}
                  {colors.map((c, i) => (
                    <span key={c.slug}>
                      {i > 0 ? " · " : ""}
                      <Link href={isEs ? `/es/bouquets/${c.slugEs}` : `/bouquets/${c.slug}`} className="text-primary hover:underline">
                        {isEs ? c.slugEs.replace("rosas-", "Rosas ").replace(/^./, (x) => x.toUpperCase()) : c.slug.replace("-roses", " roses").replace(/^./, (x) => x.toUpperCase())}
                      </Link>
                    </span>
                  ))}
                </p>
              )}
            </section>

            {/* Occasions */}
            <section className="mb-12">
              <h2 className="font-display text-2xl font-semibold text-foreground mb-3">{copy.occasionsTitle}</h2>
              <p className="font-body text-base text-foreground/80 leading-relaxed">{fill(copy.occasions, page)}</p>
            </section>

            {/* FAQ — open/close without JS */}
            <section className="mb-12">
              <h2 className="font-display text-2xl font-semibold text-foreground mb-4">{t.faqTitle(page.name)}</h2>
              <div className="space-y-3">
                {faqs.map((f) => (
                  <details key={f.question} className="group border border-border rounded-xl p-5">
                    <summary className="cursor-pointer list-none flex items-start justify-between gap-4 font-display text-base md:text-lg font-semibold text-foreground">
                      <span>{f.question}</span>
                      <span className="text-primary transition-transform group-open:rotate-45 text-xl leading-none">+</span>
                    </summary>
                    <p className="text-muted-foreground font-body text-sm md:text-base leading-relaxed mt-3">{f.answer}</p>
                  </details>
                ))}
              </div>
            </section>

            {/* Room decoration (only where Diego offers it) */}
            {page.roomDecor && (
              <section className="mb-12 bg-primary/5 rounded-lg p-6">
                <h2 className="font-display text-2xl font-semibold text-foreground mb-3">{t.roomTitle(page.name)}</h2>
                <p className="font-body text-base text-foreground/80 leading-relaxed mb-4">{t.roomText(page.name)}</p>
                <a
                  href={whatsappUrl(t.waRoom(page.name))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-body text-sm text-primary hover:underline"
                >
                  {t.roomCta} <MessageCircle className="w-4 h-4" />
                </a>
              </section>
            )}

            {/* Nearby */}
            {nearby.length > 0 && (
              <section className="mb-12">
                <h2 className="font-display text-2xl font-semibold text-foreground mb-4">{t.nearbyTitle}</h2>
                <ul className="flex flex-wrap gap-3">
                  {nearby.map((b) => (
                    <li key={b.slug}>
                      <Link
                        href={pathFor(b, language)}
                        className="inline-flex items-center bg-sage border border-sage-border hover:bg-primary hover:text-primary-foreground rounded-full px-4 py-2 font-body text-sm text-primary transition-all"
                      >
                        {b.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* CTA */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href={l("/bouquets")}
                className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-8 py-4 font-body text-sm tracking-widest uppercase hover:bg-primary/90 transition-colors rounded-lg"
              >
                {t.viewBouquets} <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={whatsappUrl(t.waBouquet(page.name))}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 border border-primary text-primary px-8 py-4 font-body text-sm tracking-widest uppercase hover:bg-primary/5 transition-colors rounded-lg"
              >
                {t.whatsapp} <MessageCircle className="w-4 h-4" />
              </a>
            </div>
            <p className="font-subtitle-script text-primary/80 text-2xl md:text-3xl text-center mt-12">{SLOGAN}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
