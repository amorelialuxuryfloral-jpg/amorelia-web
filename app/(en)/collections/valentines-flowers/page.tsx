import type { Metadata } from "next";
import ValentinePageView, { valentineMetadata } from "@/components/ValentinePageView";

/** Las fechas cambian solas (antes / después del cierre de pedidos). */
export const revalidate = 300;

export const metadata: Metadata = valentineMetadata("en");

export default function Page() {
  return <ValentinePageView language="en" />;
}
