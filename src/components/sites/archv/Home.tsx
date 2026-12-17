"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Mark } from "./Logo";
import { BASE, chf, cutOf, fromPrice, labels, products, productsOf, shortName, studio } from "./data";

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

function PauseIcon({ paused }: { paused: boolean }) {
  return paused ? (
    <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden>
      <path d="M3 1.5v9l7-4.5z" fill="currentColor" />
    </svg>
  ) : (
    <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden>
      <path d="M4 2v8M8 2v8" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

function Arrow({ left = false }: { left?: boolean }) {
  return (
    <svg viewBox="0 0 22 10" width="22" height="10" aria-hidden style={left ? { transform: "scaleX(-1)" } : undefined}>
      <path d="M0 5h21M16.5 0.5L21 5l-4.5 4.5" fill="none" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

/** 1. Carrousel de silhouettes : des personnes qui portent un sac ARCHV, avec un très grand mot derrière.
 *  ◌ Les personnes sont des photos d'illustration (Pexels, libres de droits) ; les sacs sont les vraies pièces ARCHV,
 *  posés par montage. À remplacer par les photos des looks ARCHV. */
const lookDefs = [
  { src: "look-4", slug: "harris-tweed-cabas", who: "Femme en ensemble blanc" },
  { src: "look-2", slug: "sequoia-cabas", who: "Homme en costume noir" },
  { src: "look-1", slug: "danse-lente-mini", who: "Femme en col roulé beige et jupe en maille" },
  { src: "look-5", slug: "sac-gris-fronce", who: "Femme en robe rayée" },
  { src: "look-6", slug: "chanel-istanbul", who: "Femme en tunique rouge brodée" },
  { src: "look-3", slug: "burberry-chevrons", who: "Femme en tunique corail et legging" },
];
const looks = lookDefs.map((l) => {
  const pr = products.find((p) => p.slug === l.slug)!;
  return { src: `${BASE}/sites/archv/people/${l.src}.webp`, slug: l.slug, name: shortName(pr), alt: `${l.who} qui porte la pièce ${pr.name} (photo d'illustration)`, full: pr.name };
});

function Silhouettes() {
  const n = looks.length;
  const { i, setI, paused, setPaused } = useAuto(n, 3800);
  const cur = looks[i];
  return (
    <section className="mr-sil is-home" aria-label="Silhouettes, flèches gauche et droite pour défiler">
      <div className="mr-sil-word" aria-hidden>
        Archive
      </div>
      <ul className="mr-sil-list">
        {looks.map((lk, k) => {
          let d = k - i;
          if (d > n / 2) d -= n;
          if (d < -n / 2) d += n;
          const pos = d < -2 ? "out-l" : d > 2 ? "out-r" : `p${d + 2}`;
          return (
            <li key={lk.src} className={`mr-sil-item is-person ${pos}`}>
              {d === 0 ? (
                <Link href={`/produit/${lk.slug}`} aria-label={`Voir la pièce : ${lk.full}`}>
                  <img src={lk.src} alt={lk.alt} />
                </Link>
              ) : (
                <button onClick={() => setI(k)} aria-label={`Afficher la pièce : ${lk.full}`} tabIndex={Math.abs(d) > 2 ? -1 : 0}>
                  <img src={lk.src} alt="" />
                </button>
              )}
            </li>
          );
        })}
      </ul>
      <div className="mr-sil-ctrl">
        <div className="mr-sil-nav">
          <button onClick={() => setI((i - 1 + n) % n)} aria-label="Précédent">
            <Arrow left />
          </button>
          <p key={cur.src}>{cur.name}</p>
          <button onClick={() => setI((i + 1) % n)} aria-label="Suivant">
            <Arrow />
          </button>
        </div>
        <button className="mr-sil-pause" onClick={() => setPaused(!paused)} aria-label={paused ? "Reprendre le défilement" : "Mettre le défilement en pause"}>
          <PauseIcon paused={paused} />
        </button>
      </div>
      <p className="mr-sil-note">◌ Personnes en photos d&apos;illustration, à remplacer par vos photos de looks</p>
    </section>
  );
}

const slides = [
  { src: studio("hero-1"), alt: "Sacs Danse Lente, Chanel et Burberry, escarpins Gucci" },
  { src: studio("hero-2"), alt: "Sac Harris Tweed, escarpins Maje et Jimmy Choo, sacs gris et Sequoia" },
  { src: studio("hero-3"), alt: "Veste en cuir, jupe en laine, sac Playboy et plateformes Steve Madden" },
];

/** 2. Grand diaporama photo pleine largeur. */
function Slider() {
  const { i, setI, paused, setPaused } = useAuto(slides.length, 6000);
  return (
    <section className="mr-hero" aria-label="Les gammes en photos">
      <div className="mr-hero-track">
        {slides.map((s, k) => (
          <div key={k} className={`mr-hero-slide ${k === i ? "is-on" : ""}`} role="group" aria-label={`${k + 1} sur ${slides.length}`}>
            <img src={s.src} alt={s.alt} />
          </div>
        ))}
      </div>
      <div className="mr-hero-text">
        <h1>
          Self <em>expression</em>
        </h1>
        <Link href="/collection" className="mr-hero-link">
          Explorer la collection
        </Link>
        <div className="mr-hero-bars">
          {slides.map((_, k) => (
            <button key={k} onClick={() => setI(k)} className={k === i ? "is-on" : k < i ? "is-done" : ""} aria-label={`Photo ${k + 1} sur ${slides.length}`}>
              <i key={`${i}-${paused}`} style={{ animationPlayState: paused ? "paused" : "running" }} />
            </button>
          ))}
          <button className="mr-hero-pause" onClick={() => setPaused(!paused)} aria-label={paused ? "Reprendre" : "Mettre le défilement des photos en pause"}>
            <PauseIcon paused={paused} />
          </button>
        </div>
      </div>
    </section>
  );
}

/** 3. Phrase d'introduction. */
function Intro() {
  return (
    <section className="mr-intro">
      <Mark className="mr-intro-mark" />
      <p>
        Des sacs, des souliers et des vêtements de seconde main, choisis un à un pour la pièce qu&apos;ils racontent et
        envoyés depuis la Suisse.
      </p>
    </section>
  );
}

/** 4. Les trois gammes, photo d'un côté et texte de l'autre. */
function Ranges() {
  const thumbs = [2, 2, 4];
  const shown: Record<string, string[]> = {
    sacs: ["danse-lente-mini", "furla-babylon"],
    souliers: ["maje-daim-rouge", "steve-madden-plateformes"],
    vetements: ["veste-cuir-noir", "jupe-midi-laine", "jean-calvin-klein", "casquette-militaire"],
  };
  return (
    <>
      {labels.map((l, k) => {
        const items = (shown[l.slug] ?? [])
          .map((s) => products.find((p) => p.slug === s)!)
          .filter(Boolean)
          .slice(0, thumbs[k]);
        const fallback = productsOf(l.slug).slice(0, thumbs[k]);
        const list = items.length ? items : fallback;
        return (
          <section key={l.slug} className={`mr-range ${k === 1 ? "is-rev is-beige" : ""}`}>
            <Link href={`/collection?gamme=${l.slug}`} className="mr-range-img" tabIndex={-1} aria-hidden>
              <img src={studio(`gamme-${k + 1}`)} alt="" />
            </Link>
            <div className="mr-range-head">
              <span className="mr-numeral">{l.numeral}</span>
              {l.badge && <span className="mr-badge">{l.badge}</span>}
              <h2>{l.name}</h2>
              <span className="mr-fabric">{l.fabric}</span>
            </div>
            <div className="mr-range-body">
              <p>{l.intro}</p>
              <span className="mr-from">À partir de {chf(fromPrice(l.slug))}</span>
              <div className="mr-thumbs">
                {list.map((pr) => (
                  <Link key={pr.slug} href={`/produit/${pr.slug}`} className="mr-thumb" aria-label={`${pr.brand}, ${pr.name}`}>
                    <span className="mr-thumb-img">
                      <img src={cutOf(pr)} alt="" />
                    </span>
                    <span className="mr-thumb-name">{shortName(pr)}</span>
                  </Link>
                ))}
              </div>
              <Link href={`/collection?gamme=${l.slug}`} className="mr-link">
                Découvrir la gamme
              </Link>
            </div>
          </section>
        );
      })}
    </>
  );
}

/** 5. Section sur fond vert sombre, deux colonnes décalées. */
function Craft() {
  return (
    <section className="mr-craft" id="defile">
      <div className="mr-craft-head">
        <span className="mr-craft-label">Le projet</span>
        <h2>Choisi, vérifié et photographié à la main</h2>
      </div>
      <div className="mr-craft-cols">
        <div className="mr-craft-col">
          <div className="mr-craft-img">
            <img src={studio("detail-1")} alt="Gros plan du cuir matelassé du sac Chanel" />
          </div>
          <h3>La sélection</h3>
          <p>
            Chaque pièce est choisie pour sa maison, sa matière et son histoire, puis décrite telle qu&apos;elle est :
            taille, état et défauts éventuels.
          </p>
        </div>
        <div className="mr-craft-col is-low">
          <div className="mr-craft-img">
            <img src={studio("detail-2")} alt="Gros plan de la toile à carreaux du sac Burberry" />
          </div>
          <h3>Le défilé</h3>
          <p>
            Le 10 novembre 2026, au Nucleo du Vortex à l&apos;UNIL, les pièces ont défilé aux côtés de Noaïa, Upcycle
            Down et Sarnoir, avant une exposition-vente.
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
      <Craft />
    </>
  );
}
