"use client";

import { useEffect } from "react";

/**
 * Si una foto no llega (corte de conexión o rechazo pasajero del servidor),
 * el navegador deja el icono roto hasta recargar la página. Esto la vuelve a
 * pedir sola, hasta 3 veces, en toda la web.
 */
const ESPERAS = [800, 3000, 8000];

export default function ImageRetry() {
  useEffect(() => {
    const intentos = new WeakMap<HTMLImageElement, { src: string; n: number }>();
    const timers = new Set<ReturnType<typeof setTimeout>>();

    const reintentar = (img: HTMLImageElement) => {
      const actual = img.getAttribute("src");
      if (!actual || actual.startsWith("data:") || actual.startsWith("blob:")) return;
      const base = actual.replace(/[?&]reintento=\d+$/, "");
      const previo = intentos.get(img);
      const n = previo?.src === base ? previo.n : 0;
      if (n >= ESPERAS.length) return;
      intentos.set(img, { src: base, n: n + 1 });
      const timer = setTimeout(() => {
        timers.delete(timer);
        // La foto cambió o ya cargó mientras tanto: no tocar.
        if (!img.isConnected || img.getAttribute("src") !== actual || img.naturalWidth > 0) return;
        // En las fotos propias, una dirección nueva evita la respuesta fallida guardada.
        const propia = base.startsWith("/") && !base.startsWith("//") && !base.startsWith("/_next/");
        img.src = propia ? `${base}${base.includes("?") ? "&" : "?"}reintento=${n + 1}` : base;
      }, ESPERAS[n]);
      timers.add(timer);
    };

    const alFallar = (e: Event) => {
      if (e.target instanceof HTMLImageElement) reintentar(e.target);
    };
    // Los errores de imagen no suben por la página: hay que oírlos en captura.
    window.addEventListener("error", alFallar, true);
    // Las que fallaron antes de que arrancara este código.
    document.querySelectorAll("img").forEach((img) => {
      if (img.loading !== "lazy" && img.complete && img.naturalWidth === 0) reintentar(img);
    });
    return () => {
      window.removeEventListener("error", alFallar, true);
      timers.forEach(clearTimeout);
    };
  }, []);

  return null;
}
