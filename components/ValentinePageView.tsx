import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock, MessageCircle } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd, { breadcrumbSchema, faqSchema, itemListSchema } from "@/components/JsonLd";
import { slugForHandle, slugEsForHandle } from "@/lib/bouquetSlugs";
import { valentinePhase } from "@/lib/holidayHours";
import { BASE_URL, buildMetadata } from "@/lib/seo";
import { fetchProductSummary, shopifyImageWidth } from "@/lib/shopify";
import { VALENTINE_BOUQUETS, VALENTINE_COPY, VALENTINE_PATH } from "@/lib/valentinePage";
import type { Language } from "@/i18n";

/** Página de San Valentín. Mismo estilo que las páginas de barrio (BarrioPageView). */

export function valentineMetadata(language: Language): Metadata {
  const copy = VALENTINE_COPY[language];
  return buildMetadata({
    title: copy.seoTitle,
    description: copy.seoDescription,
    path: VALENTINE_PATH.en,
    pathEs: VALENTINE_PATH.es,
    language,
  });
}

export default async function ValentinePageView({ language }: { language: Language }) {
  const isEs = language === "es";
  const copy = VALENTINE_COPY[language];
  const phase = valentinePhase();
  const notice = copy.notice[phase];
  const faqs = [...(phase === "after" ? [] : copy.datedFaqs), ...copy.faqs].map((f) => ({ question: f.q, answer: f.a }));
  const url = `${BASE_URL}${isEs ? "/es" : ""}${VALENTINE_PATH[language]}`;
  const wa = `https://wa.me/17864948647?text=${encodeURIComponent(
    isEs ? "Hola, quiero un ramo para San Valentín." : "Hi! I'd like a Valentine's Day bouquet.",
  )}`;

  const products = (
    await Promise.all(
      VALENTINE_BOUQUETS.map(async ({ handle, ...phrase }) => {
        const live = await fetchProductSummary(handle);
        if (!live?.featuredImage?.url) return null;
        return {
          handle,
          title: live.title,
          phrase: phrase[language],
          image: shopifyImageWidth(live.featuredImage.url, 600),
          alt: live.featuredImage.altText ?? live.title,
          price: live.minPrice?.amount ? Math.round(Number(live.minPrice.amount)) : null,
          href: isEs ? `/es/bouquets/${slugEsForHandle(handle)}` : `/bouquets/${slugForHandle(handle)}`,
        };
      }),
    )
  ).filter((p) => p !== null);

  return (
    <div className="min-h-screen bg-background">
      <JsonLd
        data={[
          itemListSchema(
            products.map((p) => ({ name: p.title, url: `${BASE_URL}${p.href}`, image: p.image, price: p.price ?? undefined })),
            copy.h1,
          ),
          faqSchema(faqs),
          breadcrumbSchema([
            { name: isEs ? "Inicio" : "Home", url: `${BASE_URL}${isEs ? "/es" : ""}` },
            { name: copy.h1, url },
          ]),
        ]}
      />
      <div className="pt-28 md:pt-40 lg:pt-44 pb-16">
        <div className="container mx-auto px-6">
          <Breadcrumbs items={[{ label: isEs ? "Inicio" : "Home", to: isEs ? "/es" : "/" }, { label: copy.short }]} />
          <div className="max-w-4xl mx-auto">
            <div className="text-center max-w-3xl mx-auto mt-4 md:mt-2 mb-8">
              <h1 className="font-body text-sm md:text-base font-semibold tracking-wide text-primary mb-4">{copy.h1}</h1>
              <p className="font-title-retro text-4xl md:text-5xl lg:text-6xl leading-tight text-primary text-balance">{copy.hook}</p>
              <p className="font-subtitle-script text-gold text-[2.6rem] md:text-[3.6rem] leading-none mt-3 mb-6">{copy.hookLine}</p>
              <p className="max-w-2xl mx-auto text-balance text-foreground/80 font-body text-base md:text-lg leading-relaxed">{copy.intro}</p>
            </div>

            <div className="flex items-start gap-3 p-4 bg-primary/5 border border-primary/20 rounded-lg mb-10">
              <Clock className="w-5 h-5 text-primary shrink-0 mt-0.5" />
              <div>
                <p className="font-body text-base font-semibold text-foreground">{notice.main}</p>
                <p className="font-body text-sm text-foreground/80 mt-1">{notice.detail}</p>
              </div>
            </div>

            <section className="mb-12">
              <h2 className="font-display text-2xl font-semibold text-foreground mb-4">{copy.gridTitle}</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-8">
                {products.map((p, i) => (
                  <Link key={p.handle} href={p.href} className="group block">
                    <div className="aspect-square overflow-hidden rounded-md bg-muted mb-2">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={p.image}
                        alt={p.alt}
                        loading={i < 4 ? "eager" : "lazy"}
                        width={600}
                        height={600}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <p className="font-display text-base text-foreground group-hover:text-primary">{p.title}</p>
                    <p className="font-body text-sm text-foreground/80 leading-snug mt-1 mb-1.5">{p.phrase}</p>
                    {p.price ? (
                      <p className="font-body text-sm text-muted-foreground">
                        {isEs ? "Desde" : "From"} ${p.price}
                      </p>
                    ) : null}
                  </Link>
                ))}
              </div>
            </section>

            {[
              [copy.chooseTitle, copy.choose],
              [copy.messageTitle, copy.message],
              [copy.deliveryTitle, copy.delivery],
            ].map(([title, body]) => (
              <section key={title} className="mb-10">
                <h2 className="font-display text-2xl font-semibold text-foreground mb-3">{title}</h2>
                <p className="font-body text-base text-foreground/80 leading-relaxed">{body}</p>
              </section>
            ))}

            <section className="mb-12">
              <h2 className="font-display text-2xl font-semibold text-foreground mb-4">{copy.faqTitle}</h2>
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

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href={isEs ? "/es/bouquets" : "/bouquets"}
                className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-8 py-4 font-body text-sm tracking-widest uppercase hover:bg-primary/90 transition-colors rounded-lg"
              >
                {isEs ? "Ver todos los ramos" : "See all bouquets"} <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={wa}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 border border-primary text-primary px-8 py-4 font-body text-sm tracking-widest uppercase hover:bg-primary/5 transition-colors rounded-lg"
              >
                {isEs ? "Escríbenos por WhatsApp" : "Message us on WhatsApp"} <MessageCircle className="w-4 h-4" />
              </a>
            </div>
            <p className="font-subtitle-script text-primary/80 text-2xl md:text-3xl text-center mt-12">El arte de dar y recibir con amor</p>
          </div>
        </div>
      </div>
    </div>
  );
}
