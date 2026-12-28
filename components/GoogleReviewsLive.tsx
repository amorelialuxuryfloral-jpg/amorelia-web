"use client";

import { useEffect, useRef, useState } from "react";
import { Star } from "lucide-react";
import ReviewerAvatar from "@/components/ReviewerAvatar";
import type { Language } from "@/i18n";

interface Review {
  author: string;
  authorUrl: string;
  photo: string;
  rating: number;
  text: string;
  translated: boolean;
  when: string;
  url: string;
}

interface Data {
  rating?: number;
  count?: number;
  url?: string;
  reviews: Review[];
}

const Stars = ({ value, className }: { value: number; className: string }) => (
  <span className="inline-flex items-center gap-0.5" role="img" aria-label={`${value} / 5`}>
    {[1, 2, 3, 4, 5].map((n) => (
      <Star key={n} className={`${className} ${n <= Math.round(value) ? "fill-primary text-primary" : "text-border"}`} />
    ))}
  </span>
);

/**
 * Home "What Our Clients Say" block with the live Google reviews. Same look
 * as the original static block. Asks Google only when the visitor gets close
 * to it, and renders nothing if there is no answer, so the rest of the page
 * never depends on it. Not in any schema: Google does not allow these stars
 * on products.
 */
const GoogleReviewsLive = ({ language = "en" }: { language?: Language }) => {
  const isEs = language === "es";
  const ref = useRef<HTMLDivElement>(null);
  const [data, setData] = useState<Data | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        fetch(`/api/google-reviews?lang=${isEs ? "es" : "en"}`)
          .then((r) => (r.ok ? r.json() : null))
          .then((d) => d?.reviews?.length && setData(d))
          .catch(() => {});
      },
      { rootMargin: "500px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [isEs]);

  if (!data) return <div ref={ref} aria-hidden="true" />;

  return (
    <section id="reviews" className="scroll-mt-28 lg:scroll-mt-40 py-16 md:py-20 bg-cream/40">
      <div className="container mx-auto px-6">
        <div className="text-center mb-10">
          <p className="font-subtitle-script text-gold text-[2.6rem] md:text-[3.6rem] leading-none mb-2">
            {isEs ? "Palabras que nos llenan de orgullo" : "Words that make us proud"}
          </p>
          <h2 className="font-title-retro text-4xl md:text-5xl text-primary mb-3">
            {isEs ? "Lo Que Dicen Nuestros Clientes" : "What Our Clients Say"}
          </h2>
          {data.rating && data.count ? (
            <p className="font-body text-sm text-muted-foreground flex items-center justify-center gap-2 flex-wrap">
              <Stars value={data.rating} className="w-4 h-4" />
              <span className="font-semibold text-foreground">{data.rating.toFixed(1)}</span>
              <span>
                {isEs ? `${data.count} reseñas en Google Maps` : `${data.count} reviews on Google Maps`}
              </span>
            </p>
          ) : null}
        </div>
        <div className="max-w-6xl mx-auto">
          <div className="flex overflow-x-auto snap-x snap-mandatory scroll-pl-6 md:scroll-pl-0 gap-5 pb-2 -mx-6 px-6 md:mx-0 md:px-0 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
            {data.reviews.map((r) => (
              <figure key={r.url + r.author} className="snap-start shrink-0 w-[85%] sm:w-[60%] md:w-[46%] lg:w-[32%] bg-background border border-border rounded-xl p-6 flex flex-col">
                <div className="mb-3">
                  <Stars value={r.rating} className="w-3.5 h-3.5" />
                </div>
                <blockquote className="font-body text-sm text-foreground leading-relaxed whitespace-pre-line flex-1 max-h-60 overflow-y-auto pr-1">
                  {r.text}
                </blockquote>
                {r.translated && (
                  <p className="mt-2 font-body text-[11px] text-muted-foreground">
                    {isEs ? "Traducido por Google" : "Translated by Google"}
                  </p>
                )}
                <figcaption className="mt-4 flex items-center gap-3">
                  <ReviewerAvatar name={r.author} profilePhoto={r.photo || undefined} size="md" />
                  <span className="min-w-0">
                    <a href={r.authorUrl || r.url} target="_blank" rel="noopener noreferrer nofollow" className="block font-display text-sm font-semibold text-foreground hover:underline">
                      {r.author}
                    </a>
                    <a href={r.url} target="_blank" rel="noopener noreferrer nofollow" className="block font-body text-xs text-muted-foreground mt-0.5 hover:underline">
                      Google Maps · {r.when}
                    </a>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="mt-8 text-center">
            {data.url && (
              <a href={data.url} target="_blank" rel="noopener noreferrer" className="inline-block bg-primary text-primary-foreground px-6 py-3 rounded-lg font-body text-xs sm:text-sm tracking-[0.15em] uppercase font-semibold hover:bg-primary/90 transition-colors">
                {isEs ? "Ver todas en Google" : "See all on Google"}
              </a>
            )}
            <p className="mt-3 font-body text-[11px] text-muted-foreground">
              {isEs
                ? "Google Maps elige y ordena estas reseñas por relevancia."
                : "Google Maps selects and orders these reviews by relevance."}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GoogleReviewsLive;
