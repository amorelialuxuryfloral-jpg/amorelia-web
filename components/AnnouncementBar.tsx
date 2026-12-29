"use client";

import { useEffect, useMemo, useState } from "react";
import { getMiamiTime } from "@/lib/miamiTime";
import Link from "next/link";
import { holidayBarMessage, isValentineBar } from "@/lib/holidayHours";
import { VALENTINE_PATH } from "@/lib/valentinePage";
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
  const text = cta ? (
    <span>
      {lead} - <span className="text-[#E6C675]">{cta}</span>
    </span>
  ) : (
    message
  );

  return (
    // Fixed height: 36px on phones, 42px on desktop. The fixed navbar sits at
    // exactly that offset (Navbar.tsx) — change both together. The phone text
    // scales with the screen so the longest message always fits in one line.
    <div className="bg-primary text-primary-foreground h-9 lg:h-[42px] px-2 flex items-center justify-center font-body font-bold whitespace-nowrap text-[clamp(10px,3.15vw,14px)] lg:text-[18px] leading-none tracking-normal sm:tracking-wider lg:tracking-[0.1em]">
      {mounted && isValentineBar() ? (
        <Link href={`${language === "es" ? "/es" : ""}${VALENTINE_PATH[language]}`} className="w-full h-full flex items-center justify-center">
          {text}
        </Link>
      ) : (
        text
      )}
    </div>
  );
};

export default AnnouncementBar;
