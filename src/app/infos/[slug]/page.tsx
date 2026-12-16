import { notFound } from "next/navigation";
import { Info } from "@/components/sites/archv/Info";
import { infoPages } from "@/components/sites/archv/data";

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(infoPages).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return { title: `${infoPages[slug]?.title ?? "Infos"} · The ARCHV Project` };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!infoPages[slug]) notFound();
  return <Info slug={slug} />;
}
