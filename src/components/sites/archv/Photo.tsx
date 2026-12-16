import { Figure, type Cut } from "./Figure";

const cuts: Cut[] = ["robe", "manteau", "ensemble", "pantalon"];
const shades = ["#1d1b19", "#efe8dc", "#8c6a4a", "#5b5f4e", "#6e1f2b", "#2f3d52"];

// Emplacement photo : un décor neutre avec des silhouettes et une légende
// qui dit clairement qu'une vraie photo du projet doit venir ici.
export function Photo({
  tone = "#bdb4a8",
  figures = 3,
  offset = 0,
  caption = "Photo du défilé à placer",
  className = "",
  dark = false,
}: {
  tone?: string;
  figures?: number;
  offset?: number;
  caption?: string;
  className?: string;
  dark?: boolean;
}) {
  const list = Array.from({ length: figures }, (_, i) => i + offset);
  return (
    <div
      className={`ax-photo ${dark ? "is-dark" : ""} ${className}`}
      style={{ background: `radial-gradient(120% 90% at 50% 10%, ${tone}, color-mix(in srgb, ${tone} 55%, #111))` }}
    >
      <div className="ax-photo-floor" />
      <div className="ax-photo-row">
        {list.map((n, i) => (
          <Figure key={i} cut={cuts[n % cuts.length]} color={shades[n % shades.length]} className="ax-photo-fig" />
        ))}
      </div>
      <span className="ax-photo-cap">◌ {caption}</span>
    </div>
  );
}
