import { notFound } from "next/navigation";
import { Product } from "@/components/sites/archv/Product";
import { products } from "@/components/sites/archv/data";

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = products.find((x) => x.slug === slug);
  return { title: `${p?.name ?? "Pièce"} · The ARCHV Project` };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!products.some((x) => x.slug === slug)) notFound();
  return <Product slug={slug} />;
}
