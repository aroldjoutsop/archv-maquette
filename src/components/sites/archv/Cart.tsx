"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

// Panier de démonstration : il reste dans ce navigateur (localStorage),
// rien n'est envoyé nulle part.
export type Line = { slug: string; size: string; color: number; qty: number };

type Ctx = {
  lines: Line[];
  count: number;
  add: (l: Omit<Line, "qty">) => void;
  setQty: (i: number, qty: number) => void;
  remove: (i: number) => void;
};

const CartCtx = createContext<Ctx | null>(null);
const KEY = "archv-maquette-panier";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<Line[]>([]);
  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (raw) setLines(JSON.parse(raw));
    } catch {}
  }, []);
  const save = useCallback((next: Line[]) => {
    setLines(next);
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {}
  }, []);
  const value = useMemo<Ctx>(
    () => ({
      lines,
      count: lines.reduce((s, l) => s + l.qty, 0),
      add: (l) => {
        const i = lines.findIndex((x) => x.slug === l.slug && x.size === l.size && x.color === l.color);
        if (i >= 0) save(lines.map((x, j) => (j === i ? { ...x, qty: x.qty + 1 } : x)));
        else save([...lines, { ...l, qty: 1 }]);
      },
      setQty: (i, qty) => save(lines.map((x, j) => (j === i ? { ...x, qty: Math.max(1, qty) } : x))),
      remove: (i) => save(lines.filter((_, j) => j !== i)),
    }),
    [lines, save],
  );
  return <CartCtx.Provider value={value}>{children}</CartCtx.Provider>;
}

export function useCart() {
  const c = useContext(CartCtx);
  if (!c) throw new Error("useCart hors du CartProvider");
  return c;
}
