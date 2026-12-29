import type { Metadata } from "next";
import ValentinePageView, { valentineMetadata } from "@/components/ValentinePageView";

/** Las fechas cambian solas (antes / después del cierre de pedidos). */
export const revalidate = 300;

export const metadata: Metadata = valentineMetadata("es");

export default function Page() {
  return <ValentinePageView language="es" />;
}
