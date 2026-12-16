export type Cut = "robe" | "manteau" | "ensemble" | "pantalon";

// Silhouette dessinée en SVG : elle tient la place des photos détourées
// des mannequins, en attendant les vraies photos du défilé.
export function Figure({ cut, color, className }: { cut: Cut; color: string; className?: string }) {
  const skin = "#2b2623";
  const shade = "rgba(0,0,0,.18)";
  return (
    <svg className={className} viewBox="0 0 200 520" role="img" aria-label="Silhouette (photo à placer)">
      <ellipse cx="100" cy="52" rx="20" ry="25" fill={skin} />
      <rect x="92" y="72" width="16" height="22" rx="6" fill={skin} />
      {cut === "robe" && (
        <>
          <path d="M66 98 Q100 88 134 98 L142 190 Q150 300 168 420 Q100 436 32 420 Q50 300 58 190 Z" fill={color} />
          <path d="M100 104 L100 420" stroke={shade} strokeWidth="2" />
          <rect x="44" y="104" width="14" height="150" rx="7" fill={skin} transform="rotate(8 51 104)" />
          <rect x="142" y="104" width="14" height="150" rx="7" fill={skin} transform="rotate(-8 149 104)" />
          <rect x="80" y="420" width="14" height="80" rx="6" fill={skin} />
          <rect x="106" y="420" width="14" height="80" rx="6" fill={skin} />
        </>
      )}
      {cut === "manteau" && (
        <>
          <rect x="82" y="380" width="15" height="122" rx="6" fill={skin} />
          <rect x="103" y="380" width="15" height="122" rx="6" fill={skin} />
          <path d="M60 98 Q100 86 140 98 L150 240 L156 440 Q100 452 44 440 L50 240 Z" fill={color} />
          <path d="M100 100 L92 160 L100 440" stroke={shade} strokeWidth="3" fill="none" />
          <path d="M100 100 L112 150" stroke={shade} strokeWidth="3" />
          <path d="M60 100 L40 260 L52 300 L64 170 Z" fill={color} />
          <path d="M140 100 L160 260 L148 300 L136 170 Z" fill={color} />
          <path d="M40 260 L52 300" stroke={shade} strokeWidth="2" />
        </>
      )}
      {cut === "ensemble" && (
        <>
          <path d="M70 244 L130 244 L150 498 L108 498 L100 300 L92 498 L50 498 Z" fill={color} />
          <path d="M64 98 Q100 88 136 98 L144 258 Q100 268 56 258 Z" fill={color} />
          <path d="M100 100 L100 262" stroke={shade} strokeWidth="2" />
          <path d="M64 100 L46 240 L58 252 L72 150 Z" fill={color} />
          <path d="M136 100 L154 240 L142 252 L128 150 Z" fill={color} />
          <path d="M100 300 L100 498" stroke={shade} strokeWidth="2" />
        </>
      )}
      {cut === "pantalon" && (
        <>
          <path d="M74 230 L126 230 L134 500 L106 500 L100 290 L94 500 L66 500 Z" fill={color} />
          <path d="M70 98 Q100 90 130 98 L134 236 Q100 244 66 236 Z" fill={color} opacity=".82" />
          <rect x="50" y="102" width="14" height="140" rx="7" fill={skin} transform="rotate(6 57 102)" />
          <rect x="136" y="102" width="14" height="140" rx="7" fill={skin} transform="rotate(-6 143 102)" />
        </>
      )}
      <ellipse cx="88" cy="506" rx="12" ry="5" fill={skin} />
      <ellipse cx="112" cy="506" rx="12" ry="5" fill={skin} />
    </svg>
  );
}
