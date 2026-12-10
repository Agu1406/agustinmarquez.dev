type JsonLdProps = {
  data: Record<string, unknown>;
};

/**
 * Inserta JSON-LD sin hidratación (solo SSR).
 *
 * @author Agu1406
 * @since 28/11/2026
 * @version 1.0.0
 */
export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
