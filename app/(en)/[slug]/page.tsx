import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BarrioPageView, { barrioMetadata } from "@/components/BarrioPageView";
import { BARRIO_PAGES, getBarrioBySlug } from "@/lib/barrioPages";

/** Barrio delivery pages (EN): /flower-delivery-<area>. Any other slug → 404. */
export const revalidate = 300;
export const dynamicParams = false;

export function generateStaticParams() {
  return BARRIO_PAGES.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const page = getBarrioBySlug(slug);
  return page ? barrioMetadata(page, "en") : {};
}

export default async function BarrioPageEn({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = getBarrioBySlug(slug);
  if (!page) notFound();
  return <BarrioPageView page={page} language="en" />;
}
