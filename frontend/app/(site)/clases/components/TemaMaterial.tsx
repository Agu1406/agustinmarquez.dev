import Link from "next/link";
import { SiteBand } from "../../../components/SiteBand";
import type {
  MaterialArchivo,
  MaterialPaquete,
} from "../../../lib/teoria/materialJava";
import { listarPendientesDescarga } from "../../../lib/teoria/materialJava";
import { MaterialCodigo } from "./MaterialCodigo";

type Props = {
  paquete: MaterialPaquete;
};

function idTeoria(archivo: MaterialArchivo): string {
  const base = archivo.nombre.replace(/\.java$/i, "").toLowerCase();
  return `material-teoria-${base.replace(/[^a-z0-9]+/g, "-")}`;
}

function etiquetaTeoria(nombre: string): string {
  return nombre.replace(/\.java$/i, "").replace(/_/g, " ");
}

/** Alterna clara/oscura; fuerza la última franja clara. */
function esOscura(indice: number, total: number): boolean {
  if (total <= 0) return false;
  const dark = indice % 2 === 1;
  if (indice === total - 1 && dark) return false;
  return dark;
}

function DescargaPendientes({
  nPendientes,
  hrefZip,
}: {
  nPendientes: number;
  hrefZip: string;
}) {
  if (nPendientes <= 0) return null;
  return (
    <>
      <p className="s-muted text-sm leading-relaxed">
        Cuando hayas visto la teoría, descarga los pendientes para trabajarlos
        en tu equipo.
      </p>
      <p className="mt-5">
        <a className="s-btn s-btn-secondary" href={hrefZip} download>
          Descargar pendientes ({nPendientes})
        </a>
      </p>
    </>
  );
}

/**
 * Franja padre (anclas) + franjas de teoría + descarga + ejercicios + prácticas.
 */
export function TemaMaterial({ paquete }: Props) {
  const nPendientes = listarPendientesDescarga(paquete).length;
  const hrefZip = `/api/clases/java/material/${paquete.temaSlug}/pendientes`;

  /** Tras la teoría si hay U0N; si no hay teoría, el CTA va en ejercicios. */
  const franjaDescargaTrasTeoria =
    nPendientes > 0 && paquete.teoria.length > 0;
  const totalHijas =
    paquete.teoria.length + (franjaDescargaTrasTeoria ? 1 : 0) + 2;
  const indiceDescarga = paquete.teoria.length;
  const indiceEjercicios =
    paquete.teoria.length + (franjaDescargaTrasTeoria ? 1 : 0);
  const indicePracticas = indiceEjercicios + 1;

  return (
    <div className="s-tema-material">
      <SiteBand id="material" labelledBy="titulo-material" className="scroll-mt-16">
        <h2
          id="titulo-material"
          className="s-muted s-mono text-sm uppercase tracking-wider"
        >
          Material del tema
        </h2>
        <p className="s-muted mt-2 text-sm leading-relaxed">
          Fuentes originales de este U0X. Cada bloque de teoría es una franja;
          la descarga de pendientes va al terminar la teoría.
        </p>
        <ul className="s-tema-material-anclas-list mt-5">
          {paquete.teoria.map((archivo) => (
            <li key={archivo.rel}>
              <a className="s-link s-mono text-sm" href={`#${idTeoria(archivo)}`}>
                {etiquetaTeoria(archivo.nombre)}
              </a>
            </li>
          ))}
          {franjaDescargaTrasTeoria ? (
            <li>
              <a className="s-link" href="#material-descarga">
                Descarga
              </a>
            </li>
          ) : null}
          <li>
            <a className="s-link" href="#material-ejercicios">
              Ejercicios
            </a>
          </li>
          <li>
            <a className="s-link" href="#material-practicas">
              Prácticas
            </a>
          </li>
        </ul>
        {paquete.teoria.length === 0 ? (
          <p className="s-muted mt-4">No hay ficheros de teoría en el material.</p>
        ) : null}
      </SiteBand>

      {paquete.teoria.map((archivo, i) => {
        const tituloId = `titulo-${idTeoria(archivo)}`;
        return (
          <SiteBand
            key={archivo.rel}
            id={idTeoria(archivo)}
            dark={esOscura(i, totalHijas)}
            labelledBy={tituloId}
            className="scroll-mt-16"
          >
            <h2
              id={tituloId}
              className="s-muted s-mono text-sm uppercase tracking-wider"
            >
              {etiquetaTeoria(archivo.nombre)}
            </h2>
            {archivo.explicacion &&
            (archivo.explicacion.objetivo ||
              archivo.explicacion.bullets.length > 0 ||
              archivo.explicacion.parrafos.length > 0) ? (
              <div className="s-prose s-teoria mt-4">
                {archivo.explicacion.objetivo ? (
                  <p>{archivo.explicacion.objetivo}</p>
                ) : null}
                {archivo.explicacion.bullets.length > 0 ? (
                  <ul>
                    {archivo.explicacion.bullets.map((item) => (
                      <li key={item.slice(0, 48)}>{item}</li>
                    ))}
                  </ul>
                ) : null}
                {archivo.explicacion.parrafos.map((texto) =>
                  texto.includes("\n") ? (
                    <pre key={texto.slice(0, 48)} className="s-code">
                      <code>{texto}</code>
                    </pre>
                  ) : (
                    <p key={texto.slice(0, 48)}>{texto}</p>
                  ),
                )}
              </div>
            ) : null}
            <div className="mt-6">
              <MaterialCodigo
                nombre={archivo.nombre}
                codigo={archivo.codigo}
              />
            </div>
          </SiteBand>
        );
      })}

      {franjaDescargaTrasTeoria ? (
        <SiteBand
          id="material-descarga"
          dark={esOscura(indiceDescarga, totalHijas)}
          labelledBy="titulo-material-descarga"
          className="scroll-mt-16"
        >
          <h2
            id="titulo-material-descarga"
            className="s-muted s-mono text-sm uppercase tracking-wider"
          >
            Descarga
          </h2>
          <div className="mt-4">
            <DescargaPendientes nPendientes={nPendientes} hrefZip={hrefZip} />
          </div>
        </SiteBand>
      ) : null}

      <SiteBand
        id="material-ejercicios"
        dark={esOscura(indiceEjercicios, totalHijas)}
        labelledBy="titulo-material-ejercicios"
        className="scroll-mt-16"
      >
        <h2
          id="titulo-material-ejercicios"
          className="s-muted s-mono text-sm uppercase tracking-wider"
        >
          Ejercicios
        </h2>
        <p className="s-muted mt-2 text-sm leading-relaxed">
          Pendiente a la vista; solución en un desplegable. El ZIP de pendientes
          no incluye soluciones.
        </p>
        {!franjaDescargaTrasTeoria && nPendientes > 0 ? (
          <div className="mt-4">
            <DescargaPendientes nPendientes={nPendientes} hrefZip={hrefZip} />
          </div>
        ) : null}
        {paquete.ejercicios.length === 0 ? (
          <p className="mt-6 s-muted">No hay ejercicios emparejados.</p>
        ) : (
          <div className="mt-8 flex flex-col gap-10">
            {paquete.ejercicios.map((par) => (
              <section key={par.id} aria-label={par.id}>
                <h3 className="s-teoria-h3">{par.id}</h3>
                <MaterialCodigo
                  nombre={par.pendiente.nombre}
                  codigo={par.pendiente.codigo}
                />
                {par.resuelto ? (
                  <details className="s-solucion mt-4">
                    <summary>Ver solución</summary>
                    <MaterialCodigo
                      nombre={par.resuelto.nombre}
                      codigo={par.resuelto.codigo}
                    />
                  </details>
                ) : null}
              </section>
            ))}
          </div>
        )}
      </SiteBand>

      <SiteBand
        id="material-practicas"
        dark={esOscura(indicePracticas, totalHijas)}
        labelledBy="titulo-material-practicas"
        className="scroll-mt-16"
      >
        <h2
          id="titulo-material-practicas"
          className="s-muted s-mono text-sm uppercase tracking-wider"
        >
          Prácticas
        </h2>
        <p className="s-muted mt-2 text-sm leading-relaxed">
          Proyectos de <span className="s-mono">practicas/</span>. Enunciado en
          PDF — próximamente.
        </p>
        {paquete.practicas.length === 0 ? (
          <p className="mt-6 s-muted">
            Este U0X aún no tiene prácticas en el material.
          </p>
        ) : (
          <ul className="mt-8 flex flex-col gap-10">
            {paquete.practicas.map((pr) => (
              <li key={pr.id}>
                <h3 className="s-teoria-h3">{pr.titulo}</h3>
                <p className="s-muted s-mono text-sm">
                  Enunciado en PDF — próximamente
                </p>
                {pr.pendiente ? (
                  <div className="mt-4">
                    <MaterialCodigo
                      nombre={pr.pendiente.nombre}
                      codigo={pr.pendiente.codigo}
                    />
                    {pr.resuelto ? (
                      <details className="s-solucion mt-4">
                        <summary>Ver solución</summary>
                        <MaterialCodigo
                          nombre={pr.resuelto.nombre}
                          codigo={pr.resuelto.codigo}
                        />
                      </details>
                    ) : null}
                  </div>
                ) : (
                  <p className="mt-3 s-muted text-sm">
                    Sin <span className="s-mono">.java</span> pendiente en esta
                    carpeta.
                  </p>
                )}
              </li>
            ))}
          </ul>
        )}
        <p className="mt-10">
          <Link href="#material" className="s-link s-mono text-sm">
            Volver al material
          </Link>
        </p>
      </SiteBand>
    </div>
  );
}
