import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BarrioPageView, { barrioMetadata } from "@/components/BarrioPageView";
import { BARRIO_PAGES, getBarrioBySlugEs } from "@/lib/barrioPages";

/** Barrio delivery pages (ES): /es/flores-a-domicilio-<area>. Any other slug → 404. */
export const revalidate = 300;
export const dynamicParams = false;

export function generateStaticParams() {
  return BARRIO_PAGES.map((b) => ({ slug: b.slugEs }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const page = getBarrioBySlugEs(slug);
  return page ? barrioMetadata(page, "es") : {};
}

export default async function BarrioPageEs({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = getBarrioBySlugEs(slug);
  if (!page) notFound();
  return <BarrioPageView page={page} language="es" />;
}
