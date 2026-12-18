"use client";
import Link from "next/link";
import { useState } from "react";
import { Card, Swatches } from "./Collection";
import { useCart } from "./Cart";
import { chf, labelOf, pieceOf, porteOf, products, shortName } from "./data";

type View = { src: string; alt: string; kind: "worn" | "piece" | "photo" };

export function Product({ slug }: { slug: string }) {
  const pr = products.find((x) => x.slug === slug)!;
  const lab = labelOf(pr);
  const [color, setColor] = useState(0);
  const [size, setSize] = useState<string | null>(pr.size);
  const [guide, setGuide] = useState(false);
  const [ship, setShip] = useState(false);
  const [added, setAdded] = useState(false);
  const [view, setView] = useState(0);
  const { add } = useCart();
  const others = [
    ...products.filter((x) => x.slug !== slug && x.label === pr.label),
    ...products.filter((x) => x.label !== pr.label),
  ].slice(0, 4);
  const sizes = [pr.size];
  const duo = products.find((x) => x.label === pr.label && x.slug !== slug) ?? pr;
  const worn = porteOf(pr, color);
  const cname = pr.colors[color]?.name.toLowerCase();
  const piece: View = { src: pieceOf(pr, color), alt: `${pr.brand}, ${pr.name}, coloris ${cname}`, kind: "piece" };
  const photo: View = { src: pr.img, alt: `${pr.name}, photo réelle de la pièce`, kind: "photo" };
  const VIEWS: View[] = [
    ...(worn ? [{ src: worn, alt: `Personne qui porte la pièce ${pr.name}, coloris ${cname} (photo d'illustration)`, kind: "worn" as const }] : []),
    ...(piece.src !== pr.img ? [piece] : []),
    photo,
  ];
  return (
    <>
      <section className="ax-prod">
        <div className="ax-prod-gal">
          <div
            className="ax-prod-imgs"
            onScroll={(e) => {
              const el = e.currentTarget;
              if (el.scrollWidth > el.clientWidth) setView(Math.round(el.scrollLeft / el.clientWidth));
            }}
          >
            {VIEWS.map((v, k) => (
              <div key={v.kind} className={`ax-prod-img is-${v.kind}`}>
                <img key={v.src} src={v.src} alt={v.alt} className={`is-${v.kind}`} loading={k ? "lazy" : "eager"} />
                {v.kind === "worn" && <span className="ax-worn-note">◌ Photo d&apos;illustration, à remplacer par une photo portée</span>}
                {v.kind === "photo" && pr.colors.length > 1 && (
                  <span className="ax-worn-note is-dark">Photo réelle de la pièce, coloris {pr.colors[0].name.toLowerCase()}</span>
                )}
                {v.kind !== "photo" && color > 0 && <span className="ax-tint-note">◌ Coloris {cname} : montage pour la maquette</span>}
              </div>
            ))}
          </div>
          <div className="ax-prod-bars">
            {VIEWS.map((_, k) => (
              <button
                key={k}
                type="button"
                aria-label={`Afficher la photo ${k + 1} sur ${VIEWS.length}`}
                className={view === k ? "is-on" : ""}
                onClick={(e) => {
                  const box = e.currentTarget.parentElement?.previousElementSibling as HTMLElement | null;
                  box?.scrollTo({ left: k * box.clientWidth, behavior: "smooth" });
                }}
              />
            ))}
          </div>
        </div>
        <aside className="ax-prod-panel">
          <p className="ax-crumb">
            <Link href="/collection">Collection</Link> — <Link href={`/collection?gamme=${lab.slug}`}>{lab.name}</Link>
          </p>
          <h1>{pr.name}</h1>
          <p className="ax-price">{chf(pr.price)}</p>
          <hr />
          <p className="ax-kicker">
            Coloris — <em>{pr.colors[color]?.name}</em>
          </p>
          <Swatches colors={pr.colors} value={color} onChange={setColor} />
          <p className="ax-kicker">Taille</p>
          <div className="ax-sizes">
            {sizes.map((s) => (
              <button key={s} className={size === s ? "is-on" : ""} onClick={() => { setSize(s); setAdded(false); }}>
                {s}
              </button>
            ))}
          </div>
          <button className="ax-under" onClick={() => setGuide(true)}>
            Guide des tailles
          </button>
          <button
            className="ax-btn is-full"
            disabled={!size}
            onClick={() => {
              if (!size) return;
              add({ slug, size, color });
              setAdded(true);
            }}
          >
            {!size ? "Choisir une taille" : "Ajouter au panier"}
          </button>
          <p className={`ax-added ${added ? "is-on" : ""}`} role="status">
            {added ? (
              <>
                Ajouté au panier · <Link href="/panier">Voir le panier</Link>
              </>
            ) : null}
          </p>
          <div className={`ax-acc ${ship ? "is-open" : ""}`}>
            <button onClick={() => setShip(!ship)}>
              Livraison <span>{ship ? "−" : "+"}</span>
            </button>
            <p>
              Envoi depuis la Suisse, en général sous deux jours. Ni retour ni remboursement : lisez la description et
              vérifiez les mesures avant l&apos;achat.
            </p>
          </div>
        </aside>
      </section>

      <section className="ax-duo">
        <div className="ax-duo-img">
          <Link href={`/produit/${duo.slug}`} style={{ background: lab.tone }}>
            <img src={duo.img} alt={`${duo.brand}, ${duo.name}`} />
          </Link>
        </div>
        <div className="ax-duo-text">
          <p className="ax-kicker is-gold">La pièce en détail</p>
          <h2>
            {pr.brand.startsWith("Marque") ? shortName(pr) : pr.brand} <em>· {lab.name.toLowerCase()}</em>
          </h2>
          <p>{pr.desc}</p>
          <p className="ax-duo-line">
            <span>État</span> {pr.condition}
          </p>
          <p className="ax-duo-line">
            <span>Taille</span> {pr.size}
          </p>
          <p className="ax-duo-line">
            <span>À côté</span> {duo.brand.startsWith("Marque") ? duo.name : `${duo.brand}, ${duo.name}`}
          </p>
        </div>
      </section>

      <section className="ax-more">
        <h2>Vous aimerez aussi</h2>
        <div className="ax-grid is-four">
          {others.map((o) => (
            <Card key={o.slug} slug={o.slug} />
          ))}
        </div>
      </section>

      {guide && (
        <div className="ax-modal" onClick={() => setGuide(false)}>
          <div className="ax-modal-box" onClick={(e) => e.stopPropagation()}>
            <button className="ax-modal-x" onClick={() => setGuide(false)} aria-label="Fermer">
              ×
            </button>
            <h3>Guide des tailles</h3>
            <table>
              <thead>
                <tr>
                  <th>Taille</th>
                  <th>Mesure 1</th>
                  <th>Mesure 2</th>
                  <th>Mesure 3</th>
                </tr>
              </thead>
              <tbody>
                {sizes.map((s) => (
                  <tr key={s}>
                    <td>{s}</td>
                    <td>◌</td>
                    <td>◌</td>
                    <td>◌</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="ax-modal-note">Mesures détaillées de la pièce : ◌ à compléter. Pièce unique, vérifiez les mesures avant l&apos;achat.</p>
          </div>
        </div>
      )}
    </>
  );
}
