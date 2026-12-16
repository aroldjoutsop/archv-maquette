"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { chf, labelOf, labels, products, type Color } from "./data";

export function Swatches({ colors, value, onChange }: { colors: Color[]; value: number; onChange: (i: number) => void }) {
  return (
    <div className="ax-swatches">
      {colors.map((c, i) => (
        <button
          key={i}
          className={i === value ? "is-on" : ""}
          style={{ background: c.hex }}
          onClick={() => onChange(i)}
          aria-label={c.name}
          title={c.name}
        />
      ))}
    </div>
  );
}

export function Card({ slug }: { slug: string }) {
  const pr = products.find((x) => x.slug === slug)!;
  return (
    <Link href={`/produit/${pr.slug}`} className="ax-card">
      <span className="ax-card-img">
        <img src={pr.img} alt="" />
      </span>
      <span className="ax-card-label">{pr.brand}</span>
      <span className="ax-card-name">{pr.name}</span>
      <span className="ax-card-meta">
        {chf(pr.price)} · {pr.size}
      </span>
    </Link>
  );
}

export function Collection() {
  const [filter, setFilter] = useState("tout");
  const [i, setI] = useState(0);
  const [color, setColor] = useState(0);
  useEffect(() => {
    const l = new URLSearchParams(window.location.search).get("label");
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (l && labels.some((x) => x.slug === l)) setFilter(l);
  }, []);
  const list = filter === "tout" ? products : products.filter((p) => p.label === filter);
  const cur = list[i % list.length];
  const pick = (f: string) => {
    setFilter(f);
    setI(0);
    setColor(0);
    const url = f === "tout" ? window.location.pathname : `${window.location.pathname}?label=${f}`;
    window.history.replaceState(null, "", url);
  };
  return (
    <div className="ax-coll">
      <nav className="ax-tabs">
        <button className={filter === "tout" ? "is-on" : ""} onClick={() => pick("tout")}>
          Tout
        </button>
        {labels.map((l) => (
          <button key={l.slug} className={filter === l.slug ? "is-on" : ""} onClick={() => pick(l.slug)}>
            {l.name}
          </button>
        ))}
      </nav>
      <section className="ax-feature">
        <div className="ax-feature-stage">
          <button onClick={() => { setI((i - 1 + list.length) % list.length); setColor(0); }} aria-label="Précédent">←</button>
          <img key={cur.slug} src={cur.img} alt={`${cur.brand}, ${cur.name}`} className="ax-feature-fig" />
          <button onClick={() => { setI((i + 1) % list.length); setColor(0); }} aria-label="Suivant">→</button>
          <span className="ax-feature-count">
            {(i % list.length) + 1} / {list.length}
          </span>
        </div>
        <aside className="ax-panel">
          <p className="ax-kicker is-gold">
            {labelOf(cur).name} · {cur.brand}
          </p>
          <h2>{cur.name}</h2>
          <p className="ax-price">{chf(cur.price)}</p>
          <hr />
          <p className="ax-kicker">
            Coloris — <em>{cur.colors[color]?.name}</em>
          </p>
          <Swatches colors={cur.colors} value={color} onChange={setColor} />
          <p className="ax-kicker">Taille</p>
          <p className="ax-sizes-line">
            {cur.size} · {cur.condition}
          </p>
          <Link href={`/produit/${cur.slug}`} className="ax-btn">
            Voir la pièce
          </Link>
        </aside>
      </section>
      <section className="ax-grid">
        {list.map((p) => (
          <Card key={p.slug} slug={p.slug} />
        ))}
      </section>
    </div>
  );
}
