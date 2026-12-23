"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

/**
 * Foto grande flotante de los accesorios de la ficha.
 * - Con cursor: aparece al pasar por el botón y se va al salir.
 * - En pantalla táctil: aparece al tocar y se va sola a los 2 s, al hacer
 *   scroll o al tocar otra parte.
 * Flota con position: fixed y pointer-events: none, así que no mueve nada
 * de lugar ni bloquea ningún toque.
 */

export interface AccessoryPhoto {
  src: string | null | undefined;
  label: string;
  /** Acercamiento de la foto (1 = completa). */
  zoom?: number;
  /** Punto hacia el que se acerca, en formato CSS transform-origin. */
  origin?: string;
}

interface Shown extends AccessoryPhoto {
  src: string;
  top: number;
  left: number;
  size: number;
  touch: boolean;
}

const TOUCH_MS = 2000;
const CAPTION_H = 40;
const GAP = 14;

function place(el: HTMLElement, touch: boolean): { top: number; left: number; size: number } {
  // La web usa `zoom` en computadora: las medidas de pantalla se pasan a px
  // de la página, o la foto quedaría corrida.
  const z = document.body.offsetWidth ? document.body.getBoundingClientRect().width / document.body.offsetWidth : 1;
  const rect = (n: Element) => {
    const b = n.getBoundingClientRect();
    return { top: b.top / z, bottom: b.bottom / z, left: b.left / z, right: b.right / z, height: b.height / z };
  };
  const btn = rect(el);
  const vw = document.documentElement.clientWidth;
  const vh = window.innerHeight / z;
  const size = touch ? Math.min(260, vw - 48) : 320;
  const h = size + CAPTION_H;

  if (!touch) {
    // Al lado de TODA la sección, para no tapar los otros accesorios.
    const area = rect(el.closest("[data-accessories]") ?? el);
    const roomLeft = area.left - GAP - size;
    const left = roomLeft >= 8 ? roomLeft : Math.min(area.right + GAP, vw - size - 8);
    const top = Math.max(8, Math.min(btn.top + btn.height / 2 - h / 2, vh - h - 8));
    return { top, left, size };
  }

  const above = btn.top - GAP - h;
  // Debajo del botón solo si no cabe arriba; nunca sobre la barra de compra.
  const top = above >= 8 ? above : Math.max(8, Math.min(btn.bottom + GAP, vh - h - 90));
  return { top, left: (vw - size) / 2, size };
}

export function useAccessoryPreview() {
  const [shown, setShown] = useState<Shown | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const hide = useCallback(() => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
    setShown(null);
  }, []);

  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  // Con cursor basta con salir del botón; esto es solo para lo táctil.
  const visible = !!shown?.touch;
  useEffect(() => {
    if (!visible) return;
    // En captura, para oír también el scroll dentro del carrito.
    window.addEventListener("scroll", hide, { passive: true, capture: true });
    window.addEventListener("pointerdown", hide);
    return () => {
      window.removeEventListener("scroll", hide, { capture: true });
      window.removeEventListener("pointerdown", hide);
    };
  }, [visible, hide]);

  const show = (el: HTMLElement, photo: AccessoryPhoto, touch: boolean) => {
    if (!photo.src) return;
    if (timer.current) clearTimeout(timer.current);
    setShown({ ...photo, src: photo.src, ...place(el, touch), touch });
    if (touch) timer.current = setTimeout(hide, TOUCH_MS);
  };

  /** Eventos de cursor para el botón del accesorio. */
  const hover = (photo: AccessoryPhoto) => ({
    onPointerEnter: (e: React.PointerEvent<HTMLElement>) => {
      if (e.pointerType === "mouse") show(e.currentTarget, photo, false);
    },
    onPointerLeave: (e: React.PointerEvent<HTMLElement>) => {
      if (e.pointerType === "mouse") hide();
    },
  });

  /** Llamar dentro del onClick: solo actúa en pantallas táctiles. */
  const tap = (el: HTMLElement, photo: AccessoryPhoto) => {
    if (window.matchMedia("(hover: none)").matches) show(el, photo, true);
  };

  return { shown, hover, tap, hide };
}

export default function AccessoryPreview({ shown }: { shown: Shown | null }) {
  if (!shown) return null;
  return createPortal(
    <div
      aria-hidden
      data-accessory-preview
      className="fixed z-[70] pointer-events-none rounded-xl border border-gold/60 bg-white shadow-2xl overflow-hidden animate-in fade-in duration-150"
      style={{ top: shown.top, left: shown.left, width: shown.size }}
    >
      <div className="overflow-hidden" style={{ width: "100%", height: shown.size }}>
        <img
          src={shown.src}
          alt=""
          className="w-full h-full object-contain"
          style={shown.zoom ? { transform: `scale(${shown.zoom})`, transformOrigin: shown.origin } : undefined}
        />
      </div>
      <p className="flex items-center justify-center font-body text-sm font-semibold text-foreground border-t border-gold/30" style={{ height: CAPTION_H }}>
        {shown.label}
      </p>
    </div>,
    document.body,
  );
}
