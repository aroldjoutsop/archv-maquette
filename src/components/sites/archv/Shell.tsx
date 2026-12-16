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
        <span className="ax-burger" />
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
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);
  return (
    <div className={`ax-menu ${open ? "is-open" : ""}`} aria-hidden={!open}>
      <div className="ax-menu-top">
        <button className="ax-header-btn" onClick={onClose}>
          <span className="ax-close" />
          <span>Fermer</span>
        </button>
        <Wordmark className="is-light" />
        <span className="ax-header-btn ax-right ax-ghost">&nbsp;</span>
      </div>
      <div className="ax-menu-body">
        <nav className="ax-menu-main">
          <Link href="/collection" onClick={onClose}>
            <sup>01</sup>Collection
          </Link>
          <Link href="/#defile" onClick={onClose}>
            <sup>02</sup>Le défilé
          </Link>
        </nav>
        <div className="ax-menu-side">
          <p className="ax-kicker">Les gammes</p>
          {labels.map((l) => (
            <Link key={l.slug} href={`/collection?label=${l.slug}`} onClick={onClose} className="ax-menu-row">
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
    <footer className="ax-footer">
      <div className="ax-footer-top">
        <form
          className="ax-news"
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
        >
          <p className="ax-news-title">Recevoir la lettre de The ARCHV Project</p>
          <div className="ax-news-row">
            <input type="email" placeholder="Votre adresse e-mail" aria-label="Adresse e-mail" />
            <button type="submit">S&apos;inscrire</button>
          </div>
          {sent && <p className="ax-news-note">Maquette : aucune adresse n&apos;est enregistrée.</p>}
        </form>
        <div className="ax-footer-cols">
          <div>
            <p className="ax-kicker">The ARCHV Project</p>
            <Link href="/collection">Collection</Link>
            <Link href="/#defile">Le défilé</Link>
            <Link href="/infos/contact">Instagram @the_archvproject</Link>
          </div>
          <div>
            <p className="ax-kicker">Service client</p>
            <Link href="/infos/mes-commandes">Mes commandes</Link>
            <Link href="/infos/livraison">Livraison</Link>
            <Link href="/infos/cgv">CGV</Link>
            <Link href="/infos/mentions-legales">Mentions légales</Link>
            <Link href="/infos/confidentialite">Confidentialité</Link>
            <Link href="/infos/contact">Contact</Link>
          </div>
        </div>
      </div>
      <div className="ax-footer-logo">
        <Wordmark className="is-light is-huge" />
      </div>
      <div className="ax-footer-bottom">
        <span>© 2026 The ARCHV Project</span>
        <span>Maquette · éléments marqués ◌ à compléter</span>
      </div>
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
