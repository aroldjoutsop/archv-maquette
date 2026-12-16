"use client";
import Link from "next/link";
import { useState } from "react";
import { Card, Swatches } from "./Collection";
import { useCart } from "./Cart";
import { chf, labelOf, products } from "./data";

export function Product({ slug }: { slug: string }) {
  const pr = products.find((x) => x.slug === slug)!;
  const lab = labelOf(pr);
  const [color, setColor] = useState(0);
  const [size, setSize] = useState<string | null>(null);
  const [guide, setGuide] = useState(false);
  const [ship, setShip] = useState(false);
  const [added, setAdded] = useState(false);
  const { add } = useCart();
  const others = [
    ...products.filter((x) => x.slug !== slug && x.label === pr.label),
    ...products.filter((x) => x.label !== pr.label),
  ].slice(0, 4);
  const sizes = [pr.size];
  const duo = products.find((x) => x.label === pr.label && x.slug !== slug) ?? pr;
  return (
    <>
      <section className="ax-prod">
        <div className="ax-prod-imgs">
          {[0, 1, 2, 3].map((k) => (
            <div key={k} className="ax-prod-img" style={{ background: k % 2 ? "#e6dfd4" : "#dcd4c8" }}>
              {k < 2 ? (
                <img src={pr.img} alt={k === 0 ? `${pr.brand}, ${pr.name}` : ""} className={k === 1 ? "is-zoom" : ""} />
              ) : (
                <span className="ax-photo-cap is-ink">◌ Vue {k + 1} de la pièce à placer</span>
              )}
            </div>
          ))}
        </div>
        <aside className="ax-prod-panel">
          <p className="ax-crumb">
            <Link href="/collection">Collection</Link> — <Link href={`/collection?label=${lab.slug}`}>{lab.name}</Link>
          </p>
          <p className="ax-kicker is-gold">{pr.brand}</p>
          <h1>{pr.name}</h1>
          <p className="ax-price">{chf(pr.price)}</p>
          <p className="ax-prod-desc">{pr.desc}</p>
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
            {!size ? "Choisir une taille" : added ? "Ajouté au panier" : "Ajouter au panier"}
          </button>
          {added && (
            <Link href="/panier" className="ax-under">
              Voir le panier
            </Link>
          )}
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
            {pr.brand} <em>· {lab.name.toLowerCase()}</em>
          </h2>
          <p>{pr.desc}</p>
          <p className="ax-duo-line">
            <span>État</span> {pr.condition}
          </p>
          <p className="ax-duo-line">
            <span>Taille</span> {pr.size}
          </p>
          <p className="ax-duo-line">
            <span>À côté</span> {duo.brand}, {duo.name}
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
