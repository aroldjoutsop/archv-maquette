import Link from "next/link";
import { infoPages } from "./data";

export function Info({ slug }: { slug: string }) {
  const page = infoPages[slug];
  return (
    <section className="ax-info">
      <p className="ax-crumb">
        <Link href="/">Accueil</Link> — Service client
      </p>
      <h1>{page.title}</h1>
      {page.body.map((b, i) => (
        <p key={i}>{b}</p>
      ))}
      <p className="ax-tbd-line">◌ Page à compléter</p>
    </section>
  );
}
