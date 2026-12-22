"use client";

import { useEffect, useMemo, useState } from "react";
import { getMiamiTime } from "@/lib/miamiTime";
import { holidayBarMessage } from "@/lib/holidayHours";
import type { Language } from "@/i18n";

/**
 * Announcement bar. The message depends on the CURRENT Miami time, which
 * differs between the server render and the client's load time → hydration
 * mismatch if rendered directly. Render a deterministic default first
 * (identical on server and first client render), then switch to the
 * time-accurate message after mount. (Same fix as the SPA's #418.)
 */
const AnnouncementBar = ({ language = "en" }: { language?: Language }) => {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const message = useMemo(() => {
    if (!mounted) {
      return language === "es"
        ? "Entrega en el mismo día disponible - Pide antes de las 3PM"
        : "Same-day delivery available - Order before 3PM";
    }
    const holiday = holidayBarMessage(language);
    if (holiday) return holiday;
    const { hours, day: dayOfWeek } = getMiamiTime();
    // Closing hours: Sun=closed, Sat=17, Mon-Fri=19
    const closeHour = dayOfWeek === 6 ? 17 : 19;
    const cutoff = 15; // 3PM

    // Sunday closed
    if (dayOfWeek === 0) {
      return language === "es"
        ? "Entrega al día siguiente - Pide ahora"
        : "Next-day delivery - Order now";
    }
    if (hours < cutoff) {
      return language === "es"
        ? "Entrega en el mismo día disponible - Pide antes de las 3PM"
        : "Same-day delivery available - Order before 3PM";
    }
    // Sábado después del corte: el domingo está cerrado, la próxima entrega es el lunes.
    if (dayOfWeek === 6) {
      return language === "es"
        ? "Entrega el lunes - Pide ahora"
        : "Monday delivery - Order now";
    }
    if (hours < closeHour) {
      return language === "es"
        ? "Entrega al día siguiente - Pide ahora"
        : "Next-day delivery - Order now";
    }
    return language === "es"
      ? "Entrega al día siguiente - Pide ahora"
      : "Next-day delivery - Order now";
  }, [language, mounted]);

  const [lead, cta] = message.split(" - ");

  return (
    // Same 30px height on every screen (the fixed navbar sits at top-[30px]):
    // on desktop the text is larger/bolder with a fixed line-height, and the
    // call to action after " - " is highlighted in brand gold.
    <div className="bg-primary text-primary-foreground text-center py-1.5 font-body text-[11px] md:text-xs lg:text-[15px] lg:leading-4 lg:font-semibold tracking-wider lg:tracking-[0.12em]">
      {cta ? (
        <>
          {lead} - <span className="lg:text-[#E6C675]">{cta}</span>
        </>
      ) : (
        message
      )}
    </div>
  );
};

export default AnnouncementBar;
