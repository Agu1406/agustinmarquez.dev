import type { ReactNode } from "react";
import {
  ENTORNO_COMUN,
  type ClaseEntorno as ClaseEntornoData,
  type ClaseEntornoBrand,
  type ClaseEntornoEnlace,
} from "../../../lib/claseEntorno";

type Props = {
  entorno: ClaseEntornoData;
  headingId: string;
};

function EnlaceExterno({
  href,
  children,
  className,
  download,
}: {
  href: string;
  children: ReactNode;
  className?: string;
  download?: boolean;
}) {
  return (
    <a
      href={href}
      className={className}
      {...(download
        ? { download: true }
        : { target: "_blank", rel: "noopener noreferrer" })}
    >
      {children}
      {!download ? (
        <span className="sr-only"> (se abre en una pestaña nueva)</span>
      ) : null}
    </a>
  );
}

function IconMark({ children }: { children: ReactNode }) {
  return (
    <span className="s-clase-entorno-brand-mark" aria-hidden="true">
      {children}
    </span>
  );
}

function VsCodeIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" focusable="false">
      <path
        fill="currentColor"
        d="M17.6 2.2 9.1 9.3 4.8 6.1 2 7.4v9.2l2.8 1.3 4.3-3.2 8.5 7.1L22 19.4V4.6L17.6 2.2zm0 4.3v11l-6.2-5.2 6.2-5.8z"
      />
    </svg>
  );
}

function LiveShareIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" focusable="false">
      <path
        fill="currentColor"
        d="M12 5a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7zm-7.5 13c0-2.8 3.1-4.5 7.5-4.5s7.5 1.7 7.5 4.5V20H4.5v-2zm13.2-9.2a2.6 2.6 0 1 1 0 5.2 2.6 2.6 0 0 1 0-5.2zm2.3 6.1c1.9.5 3.5 1.6 3.5 3.3V20h-3.2v-1.6c0-1.1-.5-2-1.5-2.7.4-.1.8-.2 1.2-.3zM7 8.4a2.6 2.6 0 1 1 0 5.2 2.6 2.6 0 0 1 0-5.2zm-2.3 6.1c-.4.1-.8.2-1.2.3-1 .7-1.5 1.6-1.5 2.7V20H1.5v-1.8c0-1.7 1.6-2.8 3.5-3.3.3.2.6.4.7.6z"
      />
    </svg>
  );
}

function IntellijIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" focusable="false">
      <path
        fill="currentColor"
        d="M3 3h18v18H3V3zm4.2 14.2h1.5V6.8H7.2v10.4zm5.1 0h5.5v-1.3h-4V13h3.6v-1.3h-3.6V9.4h4V8.1h-5.5v9.1z"
      />
    </svg>
  );
}

function CorrettoIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" focusable="false">
      <path
        fill="currentColor"
        d="M12 2 4 6.5v11L12 22l8-4.5v-11L12 2zm0 2.2 5.8 3.3v8.2L12 19.8l-5.8-3.3V7.5L12 4.2z"
      />
    </svg>
  );
}

function FoldersIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" focusable="false">
      <path
        fill="currentColor"
        d="M2 5.5A1.5 1.5 0 0 1 3.5 4H9l1.5 1.5H18A1.5 1.5 0 0 1 19.5 7v1.5H6.2A2.2 2.2 0 0 0 4 10.7v6.8A1.5 1.5 0 0 1 2.5 16V5.5H2zm4.5 4H21a1 1 0 0 1 1 1v8a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 6 18.5v-8a1 1 0 0 1 .5-.5z"
      />
    </svg>
  );
}

function PythonIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" focusable="false">
      <path
        fill="currentColor"
        d="M12 2c-2.9 0-2.7 1.3-2.7 1.3v1.6h2.8v.3H7.1S4 5.3 4 9.4c0 4.1 1.8 4 1.8 4h1.1v-1.9s-.1-2.2 2.2-2.2h3.8s2.1 0 2.1-2V3.4S15.2 2 12 2zm-1.5 1.1a.7.7 0 1 1 0 1.4.7.7 0 0 1 0-1.4zM9.3 13.7v1.9s.1 2.2-2.2 2.2H3.3S1 17.7 1 13.6c0-4.1 3.1-4.1 3.1-4.1h4.1v1.9s-.1 2.3 2.2 2.3h1.1zm1.5 5.3a.7.7 0 1 1 0 1.4.7.7 0 0 1 0-1.4z"
      />
    </svg>
  );
}

function CompilerIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" focusable="false">
      <path
        fill="currentColor"
        d="M4 4h16v4H4V4zm0 6h10v4H4v-4zm0 6h16v4H4v-4zm12-6h4v4h-4v-4z"
      />
    </svg>
  );
}

function brandClass(brand: ClaseEntornoBrand | undefined): string {
  if (brand === "corretto") {
    return "s-clase-entorno-brand s-clase-entorno-brand--corretto";
  }
  if (brand === "intellij") {
    return "s-clase-entorno-brand s-clase-entorno-brand--intellij";
  }
  if (brand === "vs") {
    return "s-clase-entorno-brand s-clase-entorno-brand--vscode";
  }
  if (brand === "pycharm") {
    return "s-clase-entorno-brand s-clase-entorno-brand--intellij";
  }
  return "s-clase-entorno-brand s-clase-entorno-brand--site";
}

function BrandIcon({ brand }: { brand: ClaseEntornoBrand | undefined }) {
  if (brand === "corretto") {
    return (
      <IconMark>
        <CorrettoIcon />
      </IconMark>
    );
  }
  if (brand === "folders") {
    return (
      <IconMark>
        <FoldersIcon />
      </IconMark>
    );
  }
  if (brand === "site") {
    return (
      <IconMark>
        <CompilerIcon />
      </IconMark>
    );
  }
  if (brand === "python") {
    return (
      <IconMark>
        <PythonIcon />
      </IconMark>
    );
  }
  if (brand === "mingw" || brand === "msvc") {
    return (
      <IconMark>
        <CompilerIcon />
      </IconMark>
    );
  }
  if (brand === "intellij" || brand === "pycharm") {
    return (
      <IconMark>
        <IntellijIcon />
      </IconMark>
    );
  }
  if (brand === "vs") {
    return (
      <IconMark>
        <VsCodeIcon />
      </IconMark>
    );
  }
  return null;
}

function EnlaceConTexto({ item }: { item: ClaseEntornoEnlace }) {
  const interno = item.href.startsWith("/");
  return (
    <li className="s-clase-entorno-item">
      <EnlaceExterno
        href={item.href}
        className={brandClass(item.brand)}
        download={interno}
      >
        <BrandIcon brand={item.brand} />
        {item.label}
      </EnlaceExterno>
      <p className="s-muted text-sm leading-relaxed">{item.text}</p>
    </li>
  );
}

/**
 * Descargas del toolchain + VS Code, Live Share e IDE alternativo.
 *
 * @author Agu1406
 * @since 10/12/2026
 * @version 1.0.0
 */
export function ClaseEntorno({ entorno, headingId }: Props) {
  const { vscode, liveShare } = ENTORNO_COMUN;
  const izquierda: ClaseEntornoEnlace[] = [
    ...entorno.descargas,
    ...(entorno.esqueleto ? [entorno.esqueleto] : []),
  ];

  return (
    <div className="s-clase-entorno">
      <h2 id={headingId} className="s-band-heading">
        {entorno.titulo}
      </h2>
      <p className="s-muted mx-auto mt-3 max-w-2xl text-center text-base leading-relaxed">
        {entorno.lead}
      </p>

      <div className="s-clase-entorno-grid mt-8">
        <div className="s-clase-entorno-bloque">
          <h3 className="s-clase-entorno-bloque-title">
            Descargas de {entorno.nombre}
          </h3>
          <ul className="s-clase-entorno-list">
            {izquierda.map((item) => (
              <EnlaceConTexto key={item.href} item={item} />
            ))}
          </ul>
        </div>

        <div className="s-clase-entorno-bloque">
          <h3 className="s-clase-entorno-bloque-title">Editor y clase</h3>
          <ul className="s-clase-entorno-list">
            <li className="s-clase-entorno-item">
              <EnlaceExterno
                href={vscode.href}
                className="s-clase-entorno-brand s-clase-entorno-brand--vscode"
              >
                <IconMark>
                  <VsCodeIcon />
                </IconMark>
                {vscode.label}
              </EnlaceExterno>
              <p className="s-muted text-sm leading-relaxed">{vscode.text}</p>
            </li>
            <li className="s-clase-entorno-item">
              <EnlaceExterno
                href={liveShare.href}
                className="s-clase-entorno-brand s-clase-entorno-brand--liveshare"
              >
                <IconMark>
                  <LiveShareIcon />
                </IconMark>
                {liveShare.label}
              </EnlaceExterno>
              <p className="s-muted text-sm leading-relaxed">
                {liveShare.text}
              </p>
            </li>
            {entorno.ideAlt ? <EnlaceConTexto item={entorno.ideAlt} /> : null}
          </ul>
        </div>
      </div>
    </div>
  );
}
