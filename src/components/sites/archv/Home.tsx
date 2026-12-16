"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Photo } from "./Photo";
import { Mark } from "./Logo";
import { BASE, chf, fromPrice, labelOf, labels, products, productsOf } from "./data";

function useAuto(len: number, ms: number) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setI((v) => (v + 1) % len), ms);
    return () => clearInterval(t);
  }, [paused, len, ms]);
  return { i, setI, paused, setPaused };
}

function PauseBtn({ paused, onClick, light = false }: { paused: boolean; onClick: () => void; light?: boolean }) {
  return (
    <button className={`ax-pause ${light ? "is-light" : ""}`} onClick={onClick} aria-label={paused ? "Lecture" : "Pause"}>
      {paused ? "▶" : "❚❚"}
    </button>
  );
}

function Silhouettes() {
  const n = products.length;
  const { i, setI, paused, setPaused } = useAuto(n, 3800);
  const cur = products[i];
  const lab = labelOf(cur);
  return (
    <section className="ax-sil">
      <div className="ax-sil-word" key={lab.slug}>
        {lab.name}
      </div>
      <div className="ax-sil-stage">
        {[-2, -1, 0, 1, 2].map((d) => {
          const pr = products[(i + d + n) % n];
          return (
            <Link
              key={d}
              href={`/produit/${pr.slug}`}
              className={`ax-sil-item d${d < 0 ? "m" : ""}${Math.abs(d)}`}
              aria-label={pr.name}
            >
              <img src={pr.img} alt="" />
            </Link>
          );
        })}
      </div>
      <div className="ax-sil-ctrl">
        <button onClick={() => setI((i - 1 + n) % n)} aria-label="Précédent">←</button>
        <span>
          <em>{cur.brand}</em> · {cur.name}
        </span>
        <button onClick={() => setI((i + 1) % n)} aria-label="Suivant">→</button>
        <PauseBtn paused={paused} onClick={() => setPaused(!paused)} />
      </div>
    </section>
  );
}

const slides = [
  ["chanel", "burberry-gosford", "gucci"],
  ["maje", "sac-gris", "furla"],
  ["veste-cuir", "harris-tweed", "danse-lente"],
];

function Slider() {
  const { i, setI, paused, setPaused } = useAuto(slides.length, 5200);
  return (
    <section className="ax-hero">
      {slides.map((s, k) => (
        <div key={k} className={`ax-hero-slide ${k === i ? "is-on" : ""}`}>
          <div className="ax-hero-tri">
            {s.map((n) => (
              <img key={n} src={`${BASE}/sites/archv/${n}.jpg`} alt="" />
            ))}
          </div>
        </div>
      ))}
      <div className="ax-hero-text">
        <h1>
          Self
          <br />
          <em>expression</em>
        </h1>
        <Link href="/collection" className="ax-link is-light">
          Explorer la collection
        </Link>
      </div>
      <div className="ax-hero-bars">
        {slides.map((_, k) => (
          <button key={k} onClick={() => setI(k)} className={k === i ? "is-on" : ""} aria-label={`Image ${k + 1}`}>
            <i style={{ animationPlayState: paused ? "paused" : "running" }} />
          </button>
        ))}
        <PauseBtn light paused={paused} onClick={() => setPaused(!paused)} />
      </div>
    </section>
  );
}

function Intro() {
  return (
    <section className="ax-intro">
      <Mark className="ax-intro-mark" />
      <p>
        The ARCHV Project fait vivre la mode de seconde main comme une façon de se raconter : des pièces de maisons
        et de créateurs, choisies une à une, mesurées et photographiées avec soin, puis envoyées depuis la Suisse.
      </p>
    </section>
  );
}

function Ranges() {
  const thumbs = [2, 2, 4];
  const hero = ["chanel-istanbul", "maje-daim-rouge", "veste-cuir-noir"];
  return (
    <section className="ax-ranges">
      {labels.map((l, k) => {
        const main = products.find((p) => p.slug === hero[k])!;
        const items = productsOf(l.slug)
          .filter((p) => p.slug !== main.slug)
          .slice(0, thumbs[k]);
        return (
          <article key={l.slug} className={`ax-range ${k % 2 ? "is-rev is-beige" : ""}`}>
            <div className="ax-range-img">
              <Link href={`/produit/${main.slug}`} style={{ background: l.tone }}>
                <img src={main.img} alt={`${main.brand}, ${main.name}`} />
              </Link>
            </div>
            <div className="ax-range-text">
              <span className="ax-numeral">{l.numeral}</span>
              {l.badge && <span className="ax-badge">{l.badge}</span>}
              <h2>{l.name}</h2>
              <p className="ax-fabric">{l.fabric}</p>
              <p className="ax-range-p">{l.intro}</p>
              <p className="ax-from">
                À partir de <em>{chf(fromPrice(l.slug))}</em>
              </p>
              <div className={`ax-thumbs n${items.length}`}>
                {items.map((pr) => (
                  <Link key={pr.slug} href={`/produit/${pr.slug}`} className="ax-thumb">
                    <span className="ax-thumb-img">
                      <img src={pr.img} alt="" />
                    </span>
                    <span>
                      {pr.brand.startsWith("Marque") ? chf(pr.price) : `${pr.brand} · ${chf(pr.price)}`}
                    </span>
                  </Link>
                ))}
              </div>
              <Link href={`/collection?label=${l.slug}`} className="ax-link">
                Voir la gamme
              </Link>
            </div>
          </article>
        );
      })}
    </section>
  );
}

function Show() {
  return (
    <section className="ax-show" id="defile">
      <p className="ax-kicker is-gold">Le défilé</p>
      <h2>
        Une soirée, <em>trois univers</em>
      </h2>
      <div className="ax-show-cols">
        <div>
          <Photo dark tone="#4a4540" figures={3} offset={1} caption="Photo du podium à placer" />
          <h3>Designers émergents</h3>
          <p>
            Le 10 novembre 2026, au Nucleo du Vortex sur le campus de l&apos;UNIL, Noaïa, Upcycle Down et Sarnoir
            ont défilé aux côtés des pièces de The ARCHV Project.
          </p>
        </div>
        <div className="is-low">
          <Photo dark tone="#3d3a36" figures={2} offset={4} caption="Photo de l'exposition à placer" />
          <h3>Exposition-vente</h3>
          <p>
            Après le défilé et sa performance lyrique, les pièces ont été présentées lors d&apos;une exposition-vente
            éphémère, entrée libre sur réservation.
          </p>
        </div>
      </div>
    </section>
  );
}

export function Home() {
  return (
    <>
      <Silhouettes />
      <Slider />
      <Intro />
      <Ranges />
      <Show />
    </>
  );
}
