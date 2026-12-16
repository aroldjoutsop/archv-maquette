"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { CartProvider, useCart } from "./Cart";
import { labels } from "./data";
import { Mark, Wordmark } from "./Logo";

function Preloader() {
  const [pct, setPct] = useState(0);
  const [gone, setGone] = useState(false);
  useEffect(() => {
    if (sessionStorage.getItem("archv-loaded")) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setGone(true);
      return;
    }
    let v = 0;
    const t = setInterval(() => {
      v = Math.min(100, v + 4 + Math.round(Math.random() * 6));
      setPct(v);
      if (v >= 100) {
        clearInterval(t);
        sessionStorage.setItem("archv-loaded", "1");
        setTimeout(() => setGone(true), 350);
      }
    }, 45);
    return () => clearInterval(t);
  }, []);
  if (gone) return null;
  return (
    <div className={`ax-pre ${pct >= 100 ? "is-out" : ""}`} aria-hidden="true">
      <Mark className="ax-pre-mark" />
      <div className="ax-pre-row">
        <span>Chargement</span>
        <span>{pct}%</span>
      </div>
      <div className="ax-pre-bar">
        <i style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

function Header({ onMenu }: { onMenu: () => void }) {
  const { count } = useCart();
  return (
    <header className="ax-header">
      <button className="ax-header-btn" onClick={onMenu} aria-label="Ouvrir le menu">
        <span className="mr-burger" aria-hidden><i /><i /></span>
        <span>Menu</span>
      </button>
      <Link href="/" className="ax-header-logo" aria-label="Accueil">
        <Wordmark />
      </Link>
      <Link href="/panier" className="ax-header-btn ax-right">
        Panier ({count})
      </Link>
    </header>
  );
}

function Menu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { count } = useCart();
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);
  return (
    <div className={`ax-menu ${open ? "is-open" : ""}`} aria-hidden={!open}>
      <div className="ax-menu-top">
        <button className="ax-header-btn" onClick={onClose}>
          <span className="mr-burger is-light" aria-hidden><i /><i /></span>
          <span>Fermer</span>
        </button>
        <Wordmark className="is-light" />
        <Link href="/panier" onClick={onClose} className="ax-header-btn ax-right mr-menu-cart">
          Panier ({count})
        </Link>
      </div>
      <div className="ax-menu-body">
        <nav className="ax-menu-main">
          <Link href="/collection" onClick={onClose}>
            <sup>01</sup>Collection
          </Link>
        </nav>
        <div className="ax-menu-side">
          <p className="ax-kicker">Les gammes</p>
          {labels.map((l) => (
            <Link key={l.slug} href={`/collection?gamme=${l.slug}`} onClick={onClose} className="ax-menu-row">
              <em>{l.name}</em>
              <span>{l.fabric}</span>
            </Link>
          ))}
          <Link href="/infos/mes-commandes" onClick={onClose} className="ax-menu-small">
            Mes commandes
          </Link>
          <Mark className="ax-menu-mark" />
        </div>
      </div>
    </div>
  );
}

function Footer() {
  const [sent, setSent] = useState(false);
  return (
    <footer className="mr-footer">
      <form
        className="mr-news"
        onSubmit={(e) => {
          e.preventDefault();
          setSent(true);
        }}
      >
        <em className="mr-news-title">Recevoir la lettre The ARCHV</em>
        <div className="mr-news-row">
          <label htmlFor="mr-news-mail" className="mr-sr">
            Votre adresse e-mail
          </label>
          <input id="mr-news-mail" type="email" placeholder="Votre adresse e-mail" />
          <button type="submit">S&apos;inscrire</button>
        </div>
        <p className="mr-news-note" role="status">
          {sent ? "Maquette : aucune adresse n'est enregistrée." : ""}
        </p>
      </form>
      <div className="mr-footer-cols">
        <div>
          <span className="mr-footer-h">Projet</span>
          <Link href="/collection">Collection</Link>
        </div>
        <div>
          <span className="mr-footer-h">Service client</span>
          <Link href="/infos/mes-commandes">Mes commandes</Link>
          <Link href="/infos/livraison">Livraison</Link>
          <Link href="/infos/cgv">CGV</Link>
          <Link href="/infos/mentions-legales">Mentions légales</Link>
          <Link href="/infos/confidentialite">Confidentialité</Link>
          <Link href="/infos/contact">Contact</Link>
        </div>
      </div>
      <div className="mr-footer-logo" role="img" aria-label="The ARCHV Project">
        <Wordmark className="is-light is-huge" />
      </div>
      <span className="mr-footer-copy">© 2026 The ARCHV Project. Maquette, éléments ◌ à compléter.</span>
    </footer>
  );
}

export function Shell({ children }: { children: React.ReactNode }) {
  const [menu, setMenu] = useState(false);
  return (
    <CartProvider>
      <Preloader />
      <Header onMenu={() => setMenu(true)} />
      <Menu open={menu} onClose={() => setMenu(false)} />
      <main className="ax-main">{children}</main>
      <Footer />
    </CartProvider>
  );
}
