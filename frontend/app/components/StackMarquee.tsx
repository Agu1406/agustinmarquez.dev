type StackMarqueeProps = {
  items: readonly string[];
  className?: string;
};

/**
 * Banda de stack en marquee infinito (mono muted).
 * Con prefers-reduced-motion: texto estático (CSS).
 *
 * @author Agu1406
 * @since 29/11/2026
 * @version 1.1.0
 */
export function StackMarquee({ items, className = "" }: StackMarqueeProps) {
  if (items.length === 0) return null;

  const label = items.join(" · ");
  const unit = `${label} · `;
  const repeats = Math.max(3, Math.ceil(12 / items.length));
  /**
   * La animación recorre un chunk (`unit` × repeats = 50% del track).
   * Duración ∝ longitud de ese chunk, no solo de `unit`, para igualar px/s.
   */
  const chunkChars = unit.length * repeats;
  const durationSec = Math.max(20, Math.round(chunkChars * 0.22));
  const rootClass = ["s-stack-marquee", className].filter(Boolean).join(" ");

  return (
    <div className={rootClass}>
      <p className="sr-only">Stack: {items.join(", ")}</p>
      <p className="s-muted s-mono s-text-ui s-stack-marquee-static tracking-wide">
        {label}
      </p>
      <div
        className="s-stack-marquee-track"
        aria-hidden="true"
        style={{ animationDuration: `${durationSec}s` }}
      >
        {[0, 1].map((copy) => (
          <p
            key={copy}
            className="s-muted s-mono s-text-ui s-stack-marquee-chunk tracking-wide"
          >
            {unit.repeat(repeats)}
          </p>
        ))}
      </div>
    </div>
  );
}
