// Logo redessiné d'après la vignette de la boutique : pastille grise, « THE ARCHV. » condensé, « PROJECT » en petit.
export function Mark({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 64" aria-hidden="true">
      <circle cx="32" cy="32" r="31" fill="currentColor" opacity="0.18" />
      <text x="32" y="33" textAnchor="middle" fontFamily="Oswald, sans-serif" fontWeight="600" fontSize="11.5" letterSpacing="-0.3" fill="currentColor">
        THE ARCHV.
      </text>
      <text x="32" y="41" textAnchor="middle" fontFamily="Outfit, sans-serif" fontSize="4" letterSpacing="1.2" fill="currentColor">
        PROJECT
      </text>
    </svg>
  );
}

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`ax-wordmark ${className}`}>
      <b>THE ARCHV.</b>
      <small>Project</small>
    </span>
  );
}
