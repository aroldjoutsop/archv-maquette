"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { chf, cutOf, labelOf, labels, products, shortName, type Color } from "./data";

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
    <Link href={`/produit/${pr.slug}`} className="mr-card">
      <span className="mr-card-img">
        <img src={pr.img} alt={`${pr.brand}, ${pr.name}`} />
      </span>
      <span className="mr-card-label">{labelOf(pr).name}</span>
      <span className="mr-card-name">{shortName(pr)}</span>
      <span className="mr-card-meta">
        {chf(pr.price)}
        {pr.colors.length > 1 ? ` · ${pr.colors.length} coloris` : ""}
      </span>
    </Link>
  );
}

function Arrow({ left = false }: { left?: boolean }) {
  return (
    <svg viewBox="0 0 22 10" width="22" height="10" aria-hidden style={left ? { transform: "scaleX(-1)" } : undefined}>
      <path d="M0 5h21M16.5 0.5L21 5l-4.5 4.5" fill="none" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

export function Collection() {
  const [filter, setFilter] = useState("tout");
  const [i, setI] = useState(0);
  const [color, setColor] = useState(0);
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const l = q.get("gamme") ?? q.get("label");
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (l && labels.some((x) => x.slug === l)) setFilter(l);
  }, []);
  const list = filter === "tout" ? products : products.filter((p) => p.label === filter);
  const n = list.length;
  const ci = i % n;
  const cur = list[ci];
  const lab = labelOf(cur);
  const go = (k: number) => {
    setI(((k % n) + n) % n);
    setColor(0);
  };
  const pick = (f: string) => {
    setFilter(f);
    setI(0);
    setColor(0);
    const url = f === "tout" ? window.location.pathname : `${window.location.pathname}?gamme=${f}`;
    window.history.replaceState(null, "", url);
  };
  return (
    <div className="mr-coll">
      <h1 className="mr-sr">Collection</h1>
      <nav className="mr-tabs" aria-label="Filtrer par gamme">
        <button className={filter === "tout" ? "is-on" : ""} onClick={() => pick("tout")}>
          Tout
        </button>
        {labels.map((l) => (
          <button key={l.slug} className={filter === l.slug ? "is-on" : ""} onClick={() => pick(l.slug)}>
            {l.name}
          </button>
        ))}
      </nav>
      <section className="mr-stage">
        <div className="mr-stage-left">
          <div className="mr-sil is-coll" aria-label="Pièces de la gamme, flèches gauche et droite pour défiler">
            <div className="mr-sil-word" key={lab.slug} aria-hidden>
              {lab.name.split(" ")[0]}
            </div>
            <ul className="mr-sil-list">
              {list.map((pr, k) => {
                let d = k - ci;
                if (d > n / 2) d -= n;
                if (d < -n / 2) d += n;
                const pos = d < -2 ? "out-l" : d > 2 ? "out-r" : `p${d + 2}`;
                return (
                  <li key={pr.slug} className={`mr-sil-item ${pos}`}>
                    <button onClick={() => go(k)} aria-label={`Pièce ${k + 1} sur ${n} : ${pr.name}`} tabIndex={Math.abs(d) > 2 ? -1 : 0}>
                      <img src={cutOf(pr)} alt="" />
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="mr-stage-nav">
            <button onClick={() => go(ci - 1)} aria-label="Précédent">
              <Arrow left />
            </button>
            <h2 key={cur.slug}>{shortName(cur)}</h2>
            <button onClick={() => go(ci + 1)} aria-label="Suivant">
              <Arrow />
            </button>
          </div>
        </div>
        <aside className="mr-aside">
          <span className="mr-aside-label">{lab.name}</span>
          <span className="mr-aside-price">{chf(cur.price)}</span>
          <div className="mr-aside-row">
            <p>
              <span>Coloris</span> <em>{cur.colors[color]?.name}</em>
            </p>
            <Swatches colors={cur.colors} value={color} onChange={setColor} />
          </div>
          <div className="mr-aside-row">
            <p>
              <span>Tailles</span>
            </p>
            <p className="mr-aside-sizes">{cur.size}</p>
          </div>
          <Link href={`/produit/${cur.slug}`} className="mr-btn">
            Voir la pièce
          </Link>
        </aside>
      </section>
      <ul className="mr-grid">
        {list.map((p) => (
          <li key={p.slug}>
            <Card slug={p.slug} />
          </li>
        ))}
      </ul>
    </div>
  );
}
