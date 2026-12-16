"use client";
import Link from "next/link";
import { useState } from "react";
import { useCart } from "./Cart";
import { chf, products } from "./data";

export function CartPage() {
  const { lines, setQty, remove } = useCart();
  const total = lines.reduce((t, l) => t + (products.find((x) => x.slug === l.slug)?.price ?? 0) * l.qty, 0);
  const [note, setNote] = useState(false);
  return (
    <section className="ax-cart">
      <h1>Panier</h1>
      {lines.length === 0 ? (
        <div className="ax-cart-empty">
          <p>
            <em>Votre panier est vide.</em>
          </p>
          <Link href="/collection" className="ax-btn">
            Continuer vos achats
          </Link>
        </div>
      ) : (
        <div className="ax-cart-cols">
          <ul className="ax-cart-list">
            {lines.map((l, i) => {
              const pr = products.find((x) => x.slug === l.slug)!;
              return (
                <li key={i}>
                  <span className="ax-cart-img">
                    <img src={pr.img} alt="" />
                  </span>
                  <div>
                    <Link href={`/produit/${pr.slug}`} className="ax-cart-name">{pr.name}</Link>
                    <p className="ax-cart-meta">
                      {pr.brand.startsWith("Marque") ? "" : `${pr.brand} · `}
                      {pr.colors[l.color]?.name} · {l.size.startsWith("Taille") ? l.size : `Taille ${l.size}`}
                    </p>
                    <div className="ax-qty">
                      <button onClick={() => setQty(i, l.qty - 1)} aria-label="Moins">−</button>
                      <span>{l.qty}</span>
                      <button onClick={() => setQty(i, l.qty + 1)} aria-label="Plus">+</button>
                    </div>
                  </div>
                  <div className="ax-cart-right">
                    <span>{chf(pr.price * l.qty)}</span>
                    <button className="ax-under" onClick={() => remove(i)}>
                      Retirer
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
          <aside className="ax-summary">
            <p>
              <span>Sous-total</span>
              <span>{chf(total)}</span>
            </p>
            <p>
              <span>Livraison</span>
              <span>Calculée à l&apos;étape suivante</span>
            </p>
            <hr />
            <p className="ax-total">
              <span>Total</span>
              <span>{chf(total)}</span>
            </p>
            <button className="ax-btn is-full" onClick={() => setNote(true)}>
              Passer commande
            </button>
            {note && <p className="ax-news-note is-ink">Maquette : le paiement n&apos;est pas branché.</p>}
          </aside>
        </div>
      )}
    </section>
  );
}
