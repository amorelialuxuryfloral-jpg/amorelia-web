"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import Link from "next/link";
import { format, isBefore, startOfDay } from "date-fns";
import { enUS, es as esLocale } from "date-fns/locale";
import { miamiHourNow, todayInMiami, isTodayInMiami } from "@/lib/miamiTime";
import { invokeFunction } from "@/lib/serverFunctions";
import { useCartStore } from "@/stores/cartStore";
import { toast } from "sonner";
import PaymentIcons from "@/components/PaymentIcons";
import ProductTrustBlock from "@/components/ProductTrustBlock";
import ProductRatingBar from "@/components/product/ProductRatingBar";
import ProductReviewsSection from "@/components/product/ProductReviewsSection";
import ProductInfoAccordion from "@/components/product/ProductInfoAccordion";
import ProductGuaranteeBadges from "@/components/product/ProductGuaranteeBadges";
import CalendarLite from "@/components/ui/CalendarLite";
import PopoverLite from "@/components/ui/PopoverLite";
import { roomDecorBouquetColors, type RoomDecorPackage } from "@/lib/roomDecorData";
import { calculateRoomDecorDeliveryCost, formatDeliveryCost } from "@/lib/deliveryPricing";
import { isMothersDayPromoActive } from "@/lib/mothersDayPromo";
import { trackMetaEvent } from "@/lib/metaPixel";
import { getTranslator, type Language } from "@/i18n";
import {
  Check, CalendarIcon, Clock, MapPin, Search, Loader2, Heart, ChevronDown, ChevronUp,
} from "lucide-react";

/**
 * Room Decor configurator — client part of the room decor PDP, ported 1:1
 * from the SPA's RoomDecorDetail. The server page resolves the package,
 * metadata, JSON-LD (Product schema with real-price offers) and the resolved
 * description; everything interactive (options, extras, delivery address via
 * Supabase edge functions, date/time, add-to-cart) lives here.
 *
 * Delivery pricing: room decors get FREE delivery 0–10 miles, $1.60/mile
 * after (calculateRoomDecorDeliveryCost) — no store pickup for this service.
 */

interface Props {
  pkg: RoomDecorPackage;
  /** Resolved description (live Shopify → catalog fallback, done server-side). */
  resolvedDescription: string;
  language?: Language;
}

const RoomDecorDetailClient = ({ pkg, resolvedDescription, language = "en" }: Props) => {
  const { t } = getTranslator(language);
  const addItem = useCartStore(state => state.addItem);
  const purchaseBlocked = isMothersDayPromoActive();

  const [selectedBouquetColor, setSelectedBouquetColor] = useState(roomDecorBouquetColors[0].name);
  const [selectedAddons, setSelectedAddons] = useState<number[]>([]);
  const [addRibbon, setAddRibbon] = useState(false);
  const [ribbonText, setRibbonText] = useState("");
  const [isAdding, setIsAdding] = useState(false);
  const [includesOpen, setIncludesOpen] = useState(false);

  // Delivery state
  const deliveryMethod = "delivery" as const;
  const [deliveryDate, setDeliveryDate] = useState<Date>();
  const [deliveryHour, setDeliveryHour] = useState("");
  const [desktopCalendarOpen, setDesktopCalendarOpen] = useState(false);
  const [mobileCalendarOpen, setMobileCalendarOpen] = useState(false);
  const [deliveryMiles, setDeliveryMiles] = useState<number | null>(null);
  const [deliveryZip, setDeliveryZip] = useState("");
  const [structuredAddress, setStructuredAddress] = useState<{ address1: string; city: string; province: string; zip: string; country: string } | undefined>(undefined);
  const [deliveryDuration, setDeliveryDuration] = useState("");
  const [distanceLoading, setDistanceLoading] = useState(false);
  const [distanceError, setDistanceError] = useState("");
  const [distanceTooFar, setDistanceTooFar] = useState(false);
  const [addressQuery, setAddressQuery] = useState("");
  const [predictions, setPredictions] = useState<Array<{ placeId: string; description: string; mainText: string; secondaryText: string }>>([]);
  const [showPredictions, setShowPredictions] = useState(false);
  const [autocompleteLoading, setAutocompleteLoading] = useState(false);
  const [selectedAddress, setSelectedAddress] = useState("");
  const [mapUrl, setMapUrl] = useState("");
  // The SPA attached ONE ref to both (dual-rendered) layouts — the mobile one
  // won. Two refs (repo pattern, see ProductDetailClient) keep the exact same
  // markup but make outside-click work on both layouts.
  const autocompleteDesktopRef = useRef<HTMLDivElement>(null);
  const autocompleteMobileRef = useRef<HTMLDivElement>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // GA4 + Meta: view_item / ViewContent
  useEffect(() => {
    (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag?.('event', 'view_item', {
      currency: 'USD',
      value: pkg.price,
      items: [{
        item_id: pkg.shopifyHandle,
        item_name: pkg.name,
        item_category: 'room-decor',
        price: pkg.price,
        quantity: 1,
      }],
    });
    trackMetaEvent('ViewContent', {
      content_ids: [pkg.shopifyHandle],
      content_name: pkg.name,
      content_type: 'product',
      value: pkg.price,
      currency: 'USD',
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pkg.shopifyHandle]);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      const target = e.target as Node;
      const insideDesktop = autocompleteDesktopRef.current?.contains(target);
      const insideMobile = autocompleteMobileRef.current?.contains(target);
      if (!insideDesktop && !insideMobile) setShowPredictions(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const fetchPredictions = useCallback(async (input: string) => {
    if (input.length < 3) { setPredictions([]); return; }
    setAutocompleteLoading(true);
    try {
      const { data, error } = await invokeFunction("places-autocomplete", { body: { input } });
      if (!error && data?.predictions) { setPredictions(data.predictions); setShowPredictions(true); }
    } catch {} finally { setAutocompleteLoading(false); }
  }, []);

  const handleAddressInput = useCallback((value: string) => {
    setAddressQuery(value); setSelectedAddress(""); setDeliveryMiles(null); setMapUrl(""); setDistanceError("");
    setStructuredAddress(undefined);
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => fetchPredictions(value), 350);
  }, [fetchPredictions]);

  const handleSelectPrediction = useCallback((prediction: { description: string; mainText: string; secondaryText: string }) => {
    setAddressQuery(prediction.description); setSelectedAddress(prediction.description); setShowPredictions(false); setPredictions([]);
    const fullText = prediction.description + " " + (prediction.secondaryText || "");
    const zipMatch = fullText.match(/\b(\d{5})\b/);
    if (zipMatch) setDeliveryZip(zipMatch[1]);
    (async () => {
      setDistanceLoading(true); setDistanceError(""); setDistanceTooFar(false); setDeliveryMiles(null);
      try {
        const { data, error } = await invokeFunction("calculate-distance", { body: { fullAddress: prediction.description } });
        if (error) throw new Error("Connection error");
        if (data.error) { setDistanceError(data.error); if (data.tooFar) { setDistanceTooFar(true); setDeliveryMiles(data.miles); } }
        else {
          setDeliveryMiles(data.miles); setDeliveryDuration(data.duration); if (data.mapUrl) setMapUrl(data.mapUrl);
          if (data.structuredAddress) {
            setStructuredAddress(data.structuredAddress);
            if (data.structuredAddress.zip) setDeliveryZip(data.structuredAddress.zip);
          }
        }
      } catch (e) { setDistanceError((e as Error).message || "Error calculating distance"); }
      finally { setDistanceLoading(false); }
    })();
  }, []);

  const minLeadHours = 1.5;
  const minMiamiHour = miamiHourNow() + minLeadHours;
  const getAvailableHours = (date: Date | undefined) => {
    if (!date) return [];
    const day = date.getDay();
    if (day === 0) return []; // Sunday closed
    const closeHour = day === 6 ? 17 : 19;
    const hours: string[] = [];
    for (let h = 10; h <= closeHour; h++) {
      if (isTodayInMiami(date) && h < minMiamiHour) continue;
      const ampm = h < 12 ? "AM" : "PM";
      const h12 = h === 0 ? 12 : h > 12 ? h - 12 : h;
      hours.push(`${h12}:00 ${ampm}`);
    }
    return hours;
  };
  const availableHours = getAvailableHours(deliveryDate);

  // Calendar disabled predicate — SPA rules 1:1 (past days in Miami time +
  // the May 1–12 Mother's Day window).
  const isDateDisabled = (date: Date): boolean =>
    date.getDay() === 0 || // domingo cerrado
    isBefore(startOfDay(date), startOfDay(todayInMiami())) || (date >= new Date(2026, 4, 1) && date <= new Date(2026, 4, 12));

  const toggleAddon = (idx: number) => {
    setSelectedAddons(prev => {
      if (prev.includes(idx)) return prev.filter(i => i !== idx);
      if (prev.length >= pkg.maxAddons) {
        return prev;
      }
      return [...prev, idx];
    });
  };

  const addonsCost = selectedAddons.reduce((sum, idx) => sum + (pkg.addons[idx]?.price || 0), 0);
  const ribbonCost = addRibbon && pkg.ribbonOption && ribbonText.trim() ? pkg.ribbonOption.price : 0;
  const deliveryCost = deliveryMethod === "delivery" && deliveryMiles && !distanceTooFar
    ? calculateRoomDecorDeliveryCost(deliveryMiles) : 0;
  const totalPrice = pkg.price + addonsCost + ribbonCost + deliveryCost;

  const handleAddToCart = async (): Promise<boolean> => {
    if (deliveryMethod === "delivery" && !selectedAddress) { toast.error(language === "es" ? "Elige la dirección de entrega en la lista de sugerencias." : "Please choose the delivery address from the suggestions."); return false; }
    if (deliveryMethod === "delivery" && (distanceTooFar || deliveryMiles === null)) { toast.error(language === "es" ? "No pudimos calcular el envío a esa dirección. Revísala o elígela otra vez de la lista." : "The address is invalid or out of range."); return false; }
    if (!deliveryDate || !deliveryHour) { toast.error(language === "es" ? "Elige la fecha y la hora." : "Please select a date and time."); return false; }

    setIsAdding(true);
    try {
      const addons: string[] = [];
      selectedAddons.forEach(idx => addons.push(pkg.addons[idx].label));
      if (pkg.bouquetIncluded) addons.push(`Bouquet: ${selectedBouquetColor}`);
      if (addRibbon) addons.push(`Ribbon: "${ribbonText}"`);

      // GA4 + Meta: add_to_cart / AddToCart
      const itemPrice = pkg.price + addonsCost + ribbonCost;
      (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag?.('event', 'add_to_cart', {
        currency: 'USD',
        value: itemPrice,
        items: [{
          item_id: pkg.shopifyHandle,
          item_name: pkg.name,
          item_category: 'room-decor',
          price: itemPrice,
          quantity: 1,
        }],
      });
      trackMetaEvent('AddToCart', {
        content_ids: [pkg.shopifyHandle],
        content_name: pkg.name,
        value: itemPrice,
        currency: 'USD',
      });

      await addItem({
        id: "",
        productName: pkg.name,
        bouquetType: `room-decor`,
        color: pkg.name,
        roses: pkg.bouquetIncluded?.roses || 0,
        price: pkg.price + addonsCost + ribbonCost,
        // Display split for the cart drawer: base = the package price alone;
        // paid add-ons (banner/ribbon) land in the "Extras" line.
        basePrice: pkg.price,
        deliveryCost,
        totalPrice,
        addons,
        accessory: "none",
        accessoryText: "",
        ribbonText: addRibbon ? ribbonText.trim() : "",
        crownSize: "",
        specialText: "",
        heartColor: "",
        glitter: false,
        deliveryMethod,
        deliveryName: "",
        deliveryPhone: "",
        deliveryEmail: "",
        deliveryAddress: deliveryMethod === "delivery" ? selectedAddress : "Store pickup",
        deliveryZip: deliveryMethod === "delivery" ? deliveryZip : "",
        deliveryDate: deliveryDate ? format(deliveryDate, "PPP", { locale: enUS }) : "",
        deliveryHour,
        deliveryMiles: deliveryMethod === "delivery" ? deliveryMiles : null,
        paperColor: "",
        structuredAddress: deliveryMethod === "delivery" ? structuredAddress : undefined,
        shopifyVariantId: pkg.shopifyVariantId,
        image: pkg.image,
      });
      return true;
    } catch {
      toast.error(language === "es" ? "No se pudo agregar al carrito. Inténtalo de nuevo." : "Failed to add to cart.");
      return false;
    } finally {
      setIsAdding(false);
    }
  };

  let step = 1;

  return (
    <>
      {/* ===== DESKTOP: two-column layout ===== */}
      <div className="hidden lg:grid lg:grid-cols-[minmax(0,11fr)_minmax(0,9fr)] gap-8 max-w-6xl mx-auto">
        {/* Left column — sticky image */}
        <div className="sticky top-24 self-start space-y-3 min-w-0">
          <div className="relative overflow-hidden rounded-lg bg-muted flex items-center justify-center aspect-square">
             <img src={pkg.image} alt={`${pkg.name} Miami Room Decoration – Amorelia Luxury Floral Gifts`} width={600} height={600} className="w-full h-full object-cover" />
          </div>
        </div>

        {/* Right column — product details & options */}
        <div className="min-w-0 space-y-5 lg:space-y-7">
          <div>
            {/* Rating + trust bar — between the gallery and the title (real
                5.0 / 3 Google business rating, validated claims only — same
                component as the bouquet fichas). */}
            <ProductRatingBar language={language} />
            <h1 className="font-display text-2xl lg:text-4xl font-semibold text-foreground">{pkg.name} — Room Decor Miami</h1>
            {/* The full description now lives in ProductInfoAccordion (first
                row, closed by default, always in the served HTML) — same
                structure as the bouquet fichas. */}
            <p className="font-display text-xl lg:text-3xl font-bold text-foreground mt-2 lg:mt-3">${pkg.price} <span className="text-xs lg:text-sm font-body text-muted-foreground font-normal">USD</span></p>
          </div>

          {/* What's included */}
          <Section title={t("roomDecors.whatsIncluded")} step={step++}>
            <button
              type="button"
              onClick={() => setIncludesOpen(o => !o)}
              className="w-full flex items-center justify-between p-3 rounded-lg bg-primary/5 border border-primary/10 text-left hover:bg-primary/10 transition-colors"
              aria-expanded={includesOpen}
            >
              <span className="font-body text-sm font-semibold text-foreground">
                {includesOpen ? t("roomDecors.hide") : t("roomDecors.show")} ({(language === "es" && pkg.includesEs ? pkg.includesEs : pkg.includes).length})
              </span>
              {includesOpen ? <ChevronUp className="w-4 h-4 text-primary" /> : <ChevronDown className="w-4 h-4 text-primary" />}
            </button>
            {includesOpen && (
              <div className="space-y-2 mt-3">
                {(language === "es" && pkg.includesEs ? pkg.includesEs : pkg.includes).map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3 p-3 rounded-lg bg-primary/5 border border-primary/10">
                    <Heart className="w-4 h-4 text-primary flex-shrink-0 mt-0.5 fill-primary" />
                    <p className="font-body text-sm text-foreground">{item}</p>
                  </div>
                ))}
              </div>
            )}
            {pkg.bouquetIncluded?.restrictionsApply && (
              <p className="text-xs text-muted-foreground font-body mt-3 italic">{t("roomDecors.restrictionsApply")}</p>
            )}
          </Section>

          {/* Bouquet color selection */}
          {pkg.bouquetIncluded && (
            <Section title={t("roomDecors.bouquetColor")} step={step++} subtitle={t("roomDecors.included")}>
              <p className="text-xs text-muted-foreground font-body mb-4">
                {t("roomDecors.chooseColorFor")} {pkg.bouquetIncluded.roses} {t("roomDecors.roseBouquet")}
              </p>
              <div className="grid grid-cols-3 gap-3">
                {roomDecorBouquetColors.map(color => {
                  const isActive = selectedBouquetColor === color.name;
                  return (
                    <button
                      key={color.name}
                      onClick={() => setSelectedBouquetColor(color.name)}
                      className={`relative rounded-lg border-2 overflow-hidden transition-all ${
                        isActive ? "border-primary shadow-md" : "border-border hover:border-primary/30"
                      }`}
                    >
                      <div className="aspect-square bg-muted">
                        <img src={color.image} alt={`${color.name} rose bouquet`} loading="lazy" className="w-full h-full object-cover" />
                      </div>
                      <div className={`px-2 py-1.5 font-body text-[11px] text-center ${isActive ? "bg-primary text-primary-foreground" : "bg-card text-foreground"}`}>
                        {color.name}
                      </div>
                      {isActive && <Check className="absolute top-1.5 right-1.5 w-4 h-4 text-primary-foreground bg-primary rounded-full p-0.5" />}
                    </button>
                  );
                })}
              </div>
            </Section>
          )}

          {/* Ribbon option (Overly Romantic) */}
          {pkg.ribbonOption && (
            <Section title={t("roomDecors.bouquetRibbon")} step={step++} subtitle={`+$${pkg.ribbonOption.price}`}>
              <button
                onClick={() => setAddRibbon(!addRibbon)}
                className={`w-full p-4 rounded-lg border-2 transition-all flex items-center gap-4 ${
                  addRibbon ? "border-primary bg-primary/5" : "border-border hover:border-primary/30"
                }`}
              >
                <div className="text-left flex-1">
                  <p className="font-body font-semibold text-foreground text-sm">{t("roomDecors.addRibbon")}</p>
                  <p className="text-xs text-muted-foreground font-body">+${pkg.ribbonOption.price}</p>
                </div>
                {addRibbon && <Check className="w-5 h-5 text-primary" />}
              </button>
              {addRibbon && (
                <input
                  type="text"
                  value={ribbonText}
                  onChange={(e) => setRibbonText(e.target.value)}
                  placeholder={t("roomDecors.writeRibbonText")}
                  maxLength={40}
                  className="w-full mt-3 bg-card border border-border rounded-lg px-4 py-3 font-body text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
                />
              )}
            </Section>
          )}

          {/* Complementary add-ons */}
          {pkg.addons.length > 0 && (
            <Section title={t("roomDecors.complementaryAddons")} step={step++} subtitle={`${t("roomDecors.choose")} ${pkg.maxAddons}`}>
              <p className="text-xs text-muted-foreground font-body mb-4">
                {t("roomDecors.youMayChoose")} {pkg.maxAddons} {pkg.maxAddons > 1 ? t("roomDecors.addons") : t("roomDecors.addon")}
              </p>
              <div className="space-y-2">
                {pkg.addons.map((addon, idx) => {
                  const selected = selectedAddons.includes(idx);
                  const limitReached = !selected && selectedAddons.length >= pkg.maxAddons;
                  return (
                    <button
                      key={idx}
                      onClick={() => toggleAddon(idx)}
                      disabled={limitReached}
                      aria-disabled={limitReached}
                      className={`w-full flex items-center gap-3 p-3 rounded-lg border-2 transition-all text-left ${
                        selected
                          ? "border-primary bg-primary/5"
                          : limitReached
                            ? "border-border bg-muted/40 opacity-50 cursor-not-allowed"
                            : "border-border hover:border-primary/30"
                      }`}
                    >
                      <div className="flex-1">
                        <p className="font-body text-sm text-foreground">{language === "es" && addon.labelEs ? addon.labelEs : addon.label}</p>
                        {addon.price > 0 && (
                          <p className="text-xs text-muted-foreground font-body">+${addon.price}</p>
                        )}
                      </div>
                      {selected && <Check className="w-4 h-4 text-primary flex-shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </Section>
          )}

          {/* Shipping */}
          <Section title={language === "es" ? "Envío" : "Shipping"} step={step++}>
            <div className="space-y-3 p-4 rounded-lg border border-border bg-card mb-4">
                  <p className="font-body font-semibold text-foreground text-sm">{language === "es" ? "Dirección de entrega" : "Delivery address"}</p>
                  <p className="font-body text-xs text-muted-foreground mb-2">
                    {language === "es" ? "🎁 Envío gratis hasta 10 millas · $1.60/milla después" : "🎁 Free delivery within 10 miles · $1.60/mile after"}
                  </p>
                  <div ref={autocompleteDesktopRef} className="relative notranslate" translate="no">
                    <label className="text-xs text-muted-foreground font-body block mb-1"><MapPin className="w-3 h-3 inline mr-1" />Address <span className="text-destructive">*</span></label>
                    <div className="relative">
                      <input type="text" value={addressQuery} onChange={(e) => handleAddressInput(e.target.value)} onFocus={() => predictions.length > 0 && setShowPredictions(true)}
                        placeholder={language === "es" ? "Empieza a escribir la dirección..." : "Start typing the address..."}
                        className="w-full bg-background border border-border rounded-lg px-3 py-2.5 pr-10 font-body text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30" />
                      <div className="absolute right-3 top-1/2 -translate-y-1/2">
                        {autocompleteLoading || distanceLoading ? <Loader2 className="w-4 h-4 text-muted-foreground animate-spin" /> : <Search className="w-4 h-4 text-muted-foreground" />}
                      </div>
                    </div>
                    {showPredictions && predictions.length > 0 && (
                      <div className="absolute z-50 w-full mt-1 bg-card border border-border rounded-lg shadow-lg max-h-60 overflow-y-auto">
                        {predictions.map((p) => (
                          <button key={p.placeId} onClick={() => handleSelectPrediction(p)} className="w-full text-left px-4 py-3 hover:bg-primary/5 transition-colors border-b border-border last:border-b-0">
                            <p className="font-body text-sm font-medium text-foreground">{p.mainText}</p>
                            <p className="font-body text-xs text-muted-foreground">{p.secondaryText}</p>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                  {selectedAddress && (
                    <div className="bg-primary/5 border border-primary/20 rounded-lg p-3">
                      <p className="font-body text-xs text-muted-foreground">{language === "es" ? "Dirección seleccionada:" : "Selected address:"}</p>
                      <p className="font-body text-sm text-foreground font-medium notranslate" translate="no">{selectedAddress}</p>
                    </div>
                  )}
                  {distanceError && <p className="text-sm font-body text-destructive">{distanceError}</p>}
                  {deliveryMiles !== null && !distanceTooFar && (
                    <div className="bg-primary/5 border border-primary/20 rounded-lg p-4">
                      <p className="font-body text-sm text-foreground">📍 Distance: <span className="font-semibold">{deliveryMiles} miles</span>{deliveryDuration && <span className="text-muted-foreground"> (~{deliveryDuration})</span>}</p>
                      <p className="font-body text-sm text-primary font-semibold mt-1">
                        Shipping: {deliveryCost === 0 ? 'Free ✨' : formatDeliveryCost(deliveryCost)}
                      </p>
                    </div>
                  )}
                  {mapUrl && (
                    <div className="rounded-lg overflow-hidden border border-border">
                      <img src={mapUrl} alt="Route" className="w-full h-auto block" loading="lazy" />
                    </div>
                  )}
            </div>

            {/* Date */}
            <div className="mb-4">
              <label className="text-sm font-body font-semibold text-foreground block mb-2"><CalendarIcon className="w-4 h-4 inline mr-1" /> Date</label>
              <PopoverLite
                open={desktopCalendarOpen}
                onOpenChange={setDesktopCalendarOpen}
                trigger={
                  <button type="button" onClick={() => setDesktopCalendarOpen(!desktopCalendarOpen)} className="w-full md:w-auto flex items-center gap-2 px-4 py-3 rounded-lg border border-border bg-card font-body text-sm text-foreground hover:border-primary/30 transition-all">
                    <CalendarIcon className="w-4 h-4 text-muted-foreground" />
                    {deliveryDate ? format(deliveryDate, "PPP", { locale: language === "es" ? esLocale : enUS }) : t("product.selectDate")}
                  </button>
                }
              >
                <CalendarLite language={language}
                  selected={deliveryDate}
                  onSelect={(d) => { setDeliveryDate(d); setDeliveryHour(""); setDesktopCalendarOpen(false); }}
                  disabled={isDateDisabled}
                />
              </PopoverLite>
            </div>
            {deliveryDate && (
              <div>
                <label className="text-sm font-body font-semibold text-foreground block mb-2"><Clock className="w-4 h-4 inline mr-1" /> {t("product.time")}</label>
                {availableHours.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {availableHours.map((hour) => (
                      <button key={hour} onClick={() => setDeliveryHour(hour)}
                        className={`px-4 py-2 rounded-lg border-2 text-sm font-body transition-all ${deliveryHour === hour ? "border-primary bg-primary/5 text-primary" : "border-border text-muted-foreground hover:border-primary/30"}`}>{hour}</button>
                    ))}
                  </div>
                ) : <p className="text-sm text-muted-foreground font-body">{language === "es" ? "No hay horas disponibles. Elige otro día." : "No available hours. Select another day."}</p>}
              </div>
            )}
          </Section>

          {/* Desktop sticky bottom bar */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <p className="font-body text-xs lg:text-sm text-muted-foreground leading-tight flex-1 line-clamp-1 pr-3">
                {pkg.name}
                {pkg.bouquetIncluded && ` · ${selectedBouquetColor} bouquet`}
                {addRibbon && " · Ribbon"}
                {selectedAddons.length > 0 && ` · ${selectedAddons.length} add-on${selectedAddons.length > 1 ? 's' : ''}`}
              </p>
              <p className="font-display text-xl lg:text-2xl font-bold text-foreground whitespace-nowrap">
                ${parseFloat(totalPrice.toFixed(2))}
              </p>
            </div>
            <button onClick={handleAddToCart} disabled={isAdding}
              className="w-full bg-primary text-primary-foreground py-4 lg:py-5 font-body text-sm lg:text-base tracking-[0.25em] uppercase font-semibold hover:bg-primary/90 transition-colors rounded-lg disabled:opacity-50"
              hidden={purchaseBlocked}>
              {isAdding ? "..." : t("product.orderAndPay")}
            </button>
            {purchaseBlocked && <RoomDecorPromoBlock />}
            <PaymentIcons size={22} className="pt-1" />
            <ProductTrustBlock language={language} />
          </div>
        </div>
      </div>

      {/* ===== MOBILE: stacked layout ===== */}
      <div className="lg:hidden space-y-5 max-w-lg mx-auto">
        {/* Image */}
        <div className="relative overflow-hidden rounded-lg bg-muted flex items-center justify-center aspect-square">
          <img src={pkg.image} alt={`${pkg.name} Miami Room Decoration – Amorelia Luxury Floral Gifts`} width={600} height={600} className="w-full h-full object-cover" />
        </div>

        <div className="text-center">
          {/* Rating + trust bar — between the photo and the title (real
              5.0 / 3 Google business rating, validated claims only — same
              component as the bouquet fichas). */}
          <ProductRatingBar language={language} align="center" />
          {/* Mobile visual title — NOT a heading: the desktop column already
              carries the page's single <h1> with this exact text (SPEC §2.5). */}
          <p className="font-display text-3xl font-semibold text-foreground">{pkg.name} — Room Decor Miami</p>
          {/* Description moved to ProductInfoAccordion (closed by default,
              still in the served HTML) — same structure as the bouquet fichas. */}
        </div>

        {/* What's included */}
        <Section title={t("roomDecors.whatsIncluded")} step={1}>
          <button
            type="button"
            onClick={() => setIncludesOpen(o => !o)}
            className="w-full flex items-center justify-between p-3 rounded-lg bg-primary/5 border border-primary/10 text-left hover:bg-primary/10 transition-colors"
            aria-expanded={includesOpen}
          >
            <span className="font-body text-sm font-semibold text-foreground">
              {includesOpen ? t("roomDecors.hide") : t("roomDecors.show")} ({(language === "es" && pkg.includesEs ? pkg.includesEs : pkg.includes).length})
            </span>
            {includesOpen ? <ChevronUp className="w-4 h-4 text-primary" /> : <ChevronDown className="w-4 h-4 text-primary" />}
          </button>
          {includesOpen && (
            <div className="space-y-2 mt-3">
              {(language === "es" && pkg.includesEs ? pkg.includesEs : pkg.includes).map((item, idx) => (
                <div key={idx} className="flex items-start gap-3 p-3 rounded-lg bg-primary/5 border border-primary/10">
                  <Heart className="w-4 h-4 text-primary flex-shrink-0 mt-0.5 fill-primary" />
                  <p className="font-body text-sm text-foreground">{item}</p>
                </div>
              ))}
            </div>
          )}
          {pkg.bouquetIncluded?.restrictionsApply && (
            <p className="text-xs text-muted-foreground font-body mt-3 italic">{t("roomDecors.restrictionsApply")}</p>
          )}
        </Section>

        {/* Bouquet color selection */}
        {pkg.bouquetIncluded && (
          <Section title={t("roomDecors.bouquetColor")} step={2} subtitle={t("roomDecors.included")}>
            <p className="text-xs text-muted-foreground font-body mb-4">
              {t("roomDecors.chooseColorFor")} {pkg.bouquetIncluded.roses} {t("roomDecors.roseBouquet")}
            </p>
            <div className="grid grid-cols-3 gap-3">
              {roomDecorBouquetColors.map(color => {
                const isActive = selectedBouquetColor === color.name;
                return (
                  <button
                    key={color.name}
                    onClick={() => setSelectedBouquetColor(color.name)}
                    className={`relative rounded-lg border-2 overflow-hidden transition-all ${
                      isActive ? "border-primary shadow-md" : "border-border hover:border-primary/30"
                    }`}
                  >
                    <div className="aspect-square bg-muted">
                      <img src={color.image} alt={`${color.name} rose bouquet`} loading="lazy" className="w-full h-full object-cover" />
                    </div>
                    <div className={`px-2 py-1.5 font-body text-[11px] text-center ${isActive ? "bg-primary text-primary-foreground" : "bg-card text-foreground"}`}>
                      {color.name}
                    </div>
                    {isActive && <Check className="absolute top-1.5 right-1.5 w-4 h-4 text-primary-foreground bg-primary rounded-full p-0.5" />}
                  </button>
                );
              })}
            </div>
          </Section>
        )}

        {/* Ribbon option */}
        {pkg.ribbonOption && (
          <Section title={t("roomDecors.bouquetRibbon")} step={pkg.bouquetIncluded ? 3 : 2} subtitle={`+$${pkg.ribbonOption.price}`}>
            <button
              onClick={() => setAddRibbon(!addRibbon)}
              className={`w-full p-5 rounded-lg border-2 transition-all flex items-center gap-4 ${
                addRibbon ? "border-primary bg-primary/5" : "border-border hover:border-primary/30"
              }`}
            >
              <div className="text-left flex-1">
                <p className="font-body font-semibold text-foreground">{t("roomDecors.addRibbon")}</p>
                <p className="text-xs text-muted-foreground font-body">+${pkg.ribbonOption.price}</p>
              </div>
              {addRibbon && <Check className="w-5 h-5 text-primary" />}
            </button>
            {addRibbon && (
              <input
                type="text"
                value={ribbonText}
                onChange={(e) => setRibbonText(e.target.value)}
                placeholder={t("roomDecors.writeRibbonText")}
                maxLength={40}
                className="w-full mt-3 bg-card border border-border rounded-lg px-4 py-3 font-body text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
              />
            )}
          </Section>
        )}

        {/* Complementary add-ons */}
        {pkg.addons.length > 0 && (
          <Section title={t("roomDecors.complementaryAddons")} step={step} subtitle={`${t("roomDecors.choose")} ${pkg.maxAddons}`}>
            <p className="text-xs text-muted-foreground font-body mb-4">
              {t("roomDecors.youMayChoose")} {pkg.maxAddons} {pkg.maxAddons > 1 ? t("roomDecors.addons") : t("roomDecors.addon")}
            </p>
            <div className="space-y-2">
              {pkg.addons.map((addon, idx) => {
                const selected = selectedAddons.includes(idx);
                const limitReached = !selected && selectedAddons.length >= pkg.maxAddons;
                return (
                  <button
                    key={idx}
                    onClick={() => toggleAddon(idx)}
                    disabled={limitReached}
                    aria-disabled={limitReached}
                    className={`w-full flex items-center gap-3 p-4 rounded-lg border-2 transition-all text-left ${
                      selected
                        ? "border-primary bg-primary/5"
                        : limitReached
                          ? "border-border bg-muted/40 opacity-50 cursor-not-allowed"
                          : "border-border hover:border-primary/30"
                    }`}
                  >
                    <div className="flex-1">
                      <p className="font-body text-sm text-foreground">{language === "es" && addon.labelEs ? addon.labelEs : addon.label}</p>
                      {addon.price > 0 && (
                        <p className="text-xs text-muted-foreground font-body">+${addon.price}</p>
                      )}
                    </div>
                    {selected && <Check className="w-4 h-4 text-primary flex-shrink-0" />}
                  </button>
                );
              })}
            </div>
          </Section>
        )}

        {/* Shipping */}
        <Section title={language === "es" ? "Envío" : "Shipping"} step={step + 1}>
          <div className="space-y-4 p-5 rounded-lg border border-border bg-card mb-6">
                <p className="font-body font-semibold text-foreground text-sm">{language === "es" ? "Dirección de entrega" : "Delivery address"}</p>
                <p className="font-body text-xs text-muted-foreground mb-2">
                  {language === "es" ? "🎁 Envío gratis hasta 10 millas · $1.60/milla después" : "🎁 Free delivery within 10 miles · $1.60/mile after"}
                </p>
                <div ref={autocompleteMobileRef} className="relative notranslate" translate="no">
                  <label className="text-xs text-muted-foreground font-body block mb-1"><MapPin className="w-3 h-3 inline mr-1" />Address <span className="text-destructive">*</span></label>
                  <div className="relative">
                    <input type="text" value={addressQuery} onChange={(e) => handleAddressInput(e.target.value)} onFocus={() => predictions.length > 0 && setShowPredictions(true)}
                      placeholder={language === "es" ? "Empieza a escribir la dirección..." : "Start typing the address..."}
                      className="w-full bg-background border border-border rounded-lg px-3 py-2.5 pr-10 font-body text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30" />
                    <div className="absolute right-3 top-1/2 -translate-y-1/2">
                      {autocompleteLoading || distanceLoading ? <Loader2 className="w-4 h-4 text-muted-foreground animate-spin" /> : <Search className="w-4 h-4 text-muted-foreground" />}
                    </div>
                  </div>
                  {showPredictions && predictions.length > 0 && (
                    <div className="absolute z-50 w-full mt-1 bg-card border border-border rounded-lg shadow-lg max-h-60 overflow-y-auto">
                      {predictions.map((p) => (
                        <button key={p.placeId} onClick={() => handleSelectPrediction(p)} className="w-full text-left px-4 py-3 hover:bg-primary/5 transition-colors border-b border-border last:border-b-0">
                          <p className="font-body text-sm font-medium text-foreground">{p.mainText}</p>
                          <p className="font-body text-xs text-muted-foreground">{p.secondaryText}</p>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
                {selectedAddress && (
                  <div className="bg-primary/5 border border-primary/20 rounded-lg p-3">
                    <p className="font-body text-xs text-muted-foreground">{language === "es" ? "Dirección seleccionada:" : "Selected address:"}</p>
                    <p className="font-body text-sm text-foreground font-medium notranslate" translate="no">{selectedAddress}</p>
                  </div>
                )}
                {distanceError && <p className="text-sm font-body text-destructive">{distanceError}</p>}
                {deliveryMiles !== null && !distanceTooFar && (
                  <div className="bg-primary/5 border border-primary/20 rounded-lg p-4">
                    <p className="font-body text-sm text-foreground">📍 Distance: <span className="font-semibold">{deliveryMiles} miles</span>{deliveryDuration && <span className="text-muted-foreground"> (~{deliveryDuration})</span>}</p>
                    <p className="font-body text-sm text-primary font-semibold mt-1">
                      Shipping: {deliveryCost === 0 ? 'Free ✨' : formatDeliveryCost(deliveryCost)}
                    </p>
                  </div>
                )}
                {mapUrl && (
                  <div className="rounded-lg overflow-hidden border border-border">
                    <img src={mapUrl} alt="Route" className="w-full h-auto block" loading="lazy" />
                  </div>
                )}
          </div>

          {/* Date */}
          <div className="mb-4">
            <label className="text-sm font-body font-semibold text-foreground block mb-2"><CalendarIcon className="w-4 h-4 inline mr-1" /> Date</label>
            <PopoverLite
              open={mobileCalendarOpen}
              onOpenChange={setMobileCalendarOpen}
              trigger={
                <button type="button" onClick={() => setMobileCalendarOpen(!mobileCalendarOpen)} className="w-full flex items-center gap-2 px-4 py-3 rounded-lg border border-border bg-card font-body text-sm text-foreground hover:border-primary/30 transition-all">
                  <CalendarIcon className="w-4 h-4 text-muted-foreground" />
                  {deliveryDate ? format(deliveryDate, "PPP", { locale: language === "es" ? esLocale : enUS }) : t("product.selectDate")}
                </button>
              }
            >
              <CalendarLite language={language}
                selected={deliveryDate}
                onSelect={(d) => { setDeliveryDate(d); setDeliveryHour(""); setMobileCalendarOpen(false); }}
                disabled={isDateDisabled}
              />
            </PopoverLite>
          </div>
          {deliveryDate && (
            <div>
              <label className="text-sm font-body font-semibold text-foreground block mb-2"><Clock className="w-4 h-4 inline mr-1" /> {t("product.time")}</label>
              {availableHours.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {availableHours.map((hour) => (
                    <button key={hour} onClick={() => setDeliveryHour(hour)}
                      className={`px-4 py-2 rounded-lg border-2 text-sm font-body transition-all ${deliveryHour === hour ? "border-primary bg-primary/5 text-primary" : "border-border text-muted-foreground hover:border-primary/30"}`}>{hour}</button>
                  ))}
                </div>
              ) : <p className="text-sm text-muted-foreground font-body">{language === "es" ? "No hay horas disponibles. Elige otro día." : "No available hours. Select another day."}</p>}
            </div>
          )}
        </Section>

        {/* Mobile sticky bottom bar */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <p className="font-body text-[10px] text-muted-foreground leading-tight flex-1 line-clamp-1 pr-3">
              {pkg.name}
              {pkg.bouquetIncluded && ` · ${selectedBouquetColor} bouquet`}
              {addRibbon && " · Ribbon"}
              {selectedAddons.length > 0 && ` · ${selectedAddons.length} add-on${selectedAddons.length > 1 ? 's' : ''}`}
            </p>
            <p className="font-display text-lg font-bold text-foreground whitespace-nowrap">
              ${parseFloat(totalPrice.toFixed(2))}
            </p>
          </div>
          <button onClick={handleAddToCart} disabled={isAdding}
            className="w-full bg-primary text-primary-foreground py-4 font-body text-sm tracking-[0.25em] uppercase font-semibold hover:bg-primary/90 transition-colors rounded-lg disabled:opacity-50"
            hidden={purchaseBlocked}>
            {isAdding ? "..." : t("product.orderAndPay")}
          </button>
          {purchaseBlocked && <RoomDecorPromoBlock />}
          <PaymentIcons size={22} className="pt-1" />
          <ProductTrustBlock language={language} />
        </div>
      </div>

      {/* ===== Shared post-purchase-CTA blocks (mobile AND desktop) =====
          Same structure as the bouquet fichas: Google reviews carousel →
          accordion (description first, CLOSED by default; faqs=[] because
          room decor has NO real FAQs — NADA INVENTADO, so no FAQPage schema
          either) → guarantee badges. The closing GoogleReviewsSummary lives
          in the server page, like on the bouquet pages. */}
      <ProductReviewsSection language={language} />
      <ProductInfoAccordion
        description={resolvedDescription}
        language={language}
        faqs={[]}
      />
      <ProductGuaranteeBadges language={language} />
    </>
  );
};

const Section = ({ title, step, subtitle, children }: { title: string; step: number; subtitle?: string; children: React.ReactNode }) => (
  <div>
    <div className="flex items-center gap-2 mb-3">
      <span className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-display text-xs font-semibold">{step}</span>
      {/* Configurator step labels ("What's Included", "Shipping", …) are UI
          labels, NOT document headings (SPEC §0f, §2.5) — same style, plain <p>. */}
      <p className="font-display text-base font-semibold text-foreground">{title}</p>
      {subtitle && <span className="bg-secondary text-secondary-foreground text-[10px] px-1.5 py-0.5 rounded-full font-body">{subtitle}</span>}
    </div>
    {children}
  </div>
);

const RoomDecorPromoBlock = () => (
  <div className="rounded-lg border-2 border-primary/30 bg-primary/5 p-4 space-y-2">
    <p className="font-body text-sm font-semibold text-foreground text-center">
      Available again on May 13, 2026
    </p>
    <p className="font-body text-xs text-muted-foreground text-center">
      During our Mother&apos;s Day Special Edition (May 1 – May 12), only the Mother&apos;s Day collection
      is available for purchase.
    </p>
    <Link
      href="/mothers-day"
      className="block text-center text-primary hover:underline font-body text-xs tracking-wider uppercase font-semibold pt-1"
    >
      Check out our Mother&apos;s Day Collection →
    </Link>
  </div>
);

export default RoomDecorDetailClient;
