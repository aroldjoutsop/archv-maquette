"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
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
  const { count, flash } = useCart();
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
        Panier <span key={flash} className={flash ? "mr-count is-bump" : "mr-count"}>({count})</span>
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


function Toast() {
  const { flash } = useCart();
  const [show, setShow] = useState(false);
  useEffect(() => {
    if (!flash) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setShow(true);
    const t = setTimeout(() => setShow(false), 3600);
    return () => clearTimeout(t);
  }, [flash]);
  return (
    <div className={`mr-toast ${show ? "is-on" : ""}`} role="status" aria-live="polite">
      {show && (
        <>
          <em>Ajouté au panier</em>
          <Link href="/panier">Panier</Link>
        </>
      )}
    </div>
  );
}

// Apparitions au défilement, comme sur meirose.bj : chaque bloc monte et se
// révèle quand il entre à l'écran, avec un léger décalage entre voisins.
const RV = [
  ".mr-intro > *",
  ".mr-range-img",
  ".mr-range-head > *",
  ".mr-range-body > *",
  ".mr-thumb",
  ".mr-craft-head > *",
  ".mr-craft-col",
  ".mr-tabs",
  ".mr-aside > *",
  ".mr-card",
  ".ax-prod-panel > *",
  ".ax-duo > *",
  ".ax-more > *",
  ".ax-cart h1",
  ".ax-cart-list li",
  ".ax-summary",
  ".ax-cart-empty",
  ".ax-info > *",
  ".mr-news",
  ".mr-footer-cols > *",
  ".mr-footer-logo",
].join(",");

function useReveal(path: string) {
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px 60px 0px" },
    );
    const tag = () => {
      document.querySelectorAll<HTMLElement>(RV).forEach((el) => {
        if (el.classList.contains("mr-rv")) return;
        const sib = el.parentElement ? Array.from(el.parentElement.children).indexOf(el) : 0;
        el.style.setProperty("--d", `${Math.min(sib, 4) * 0.07}s`);
        el.classList.add("mr-rv");
        io.observe(el);
      });
    };
    tag();
    // Filet de sécurité : tout ce qui est déjà à l'écran ou au-dessus s'affiche, même si l'observateur a manqué l'élément.
    const sweep = () => {
      const lim = window.innerHeight + 60;
      document.querySelectorAll<HTMLElement>(".mr-rv:not(.is-in)").forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top < lim && (r.width > 0 || r.height > 0)) el.classList.add("is-in");
      });
    };
    let t = 0;
    const onScroll = () => {
      if (!t) t = window.setTimeout(() => { t = 0; sweep(); }, 120);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    const t0 = window.setTimeout(sweep, 400);
    const mo = new MutationObserver(tag);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.clearTimeout(t0);
      window.clearTimeout(t);
    };
  }, [path]);
}

function useScrollFx() {
  useEffect(() => {
    let raf = 0;
    const run = () => {
      raf = 0;
      const y = window.scrollY;
      document.documentElement.classList.toggle("mr-scrolled", y > 10);
      const hero = document.querySelector<HTMLElement>(".mr-hero");
      if (hero) {
        const r = hero.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, -r.top / r.height));
        hero.style.setProperty("--p", p.toFixed(3));
      }
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(run);
    };
    run();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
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

function Fx() {
  const path = usePathname();
  useReveal(path);
  useScrollFx();
  return null;
}

export function Shell({ children }: { children: React.ReactNode }) {
  const [menu, setMenu] = useState(false);
  return (
    <CartProvider>
      <Fx />
      <Preloader />
      <Header onMenu={() => setMenu(true)} />
      <Menu open={menu} onClose={() => setMenu(false)} />
      <main className="ax-main">{children}</main>
      <Footer />
      <Toast />
    </CartProvider>
  );
}
