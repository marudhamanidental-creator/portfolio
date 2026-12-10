/** "CM" monogram used as the identity mark. */
export function Monogram({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden>
      <rect x="0.5" y="0.5" width="47" height="47" fill="none" stroke="currentColor" strokeOpacity="0.45" />
      <text x="24" y="31" textAnchor="middle" fontFamily="Cormorant Garamond, Georgia, serif" fontSize="22" fontStyle="italic" fill="currentColor">
        CM
      </text>
    </svg>
  );
}
