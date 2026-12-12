import { assertLegalIdentity, LEGAL } from "../lib/site";

/**
 * Contenedor común para las páginas legales (título, fecha y texto con estilo).
 *
 * @author Agu1406
 * @since 09/10/2026
 * @version 1.1.0
 */
export default function LegalPage({
  title,
  children,
}: Readonly<{
  title: string;
  children: React.ReactNode;
}>) {
  assertLegalIdentity();

  return (
    <article className="max-w-2xl">
      <h1 className="s-text-display font-semibold tracking-tight">{title}</h1>
      <p className="s-muted s-text-ui mt-3">
        Última actualización: {LEGAL.lastUpdate}
      </p>
      <div className="s-prose mt-6">{children}</div>
    </article>
  );
}
