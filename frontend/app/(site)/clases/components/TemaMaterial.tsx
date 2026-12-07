import Link from "next/link";
import { SiteBand } from "../../../components/SiteBand";
import type {
  MaterialArchivo,
  MaterialPaquete,
} from "../../../lib/teoria/materialJava";
import {
  contarPacks,
  etiquetaTeoriaLegible,
  partesNombreMaterial,
} from "../../../lib/teoria/materialJava";
import { MaterialCodigo } from "./MaterialCodigo";
import { MaterialDescargaPacks } from "./MaterialDescargaPacks";

type Props = {
  paquete: MaterialPaquete;
  temaTitulo: string;
  contextoUnidad?: string;
  /** Índice de la primera franja de este bloque (p. ej. 1 si la intro del apunte es 0). */
  bandOffset?: number;
};

function idTeoria(archivo: MaterialArchivo): string {
  const base = archivo.rel.replace(/\.java$/i, "").toLowerCase();
  return `material-teoria-${base.replace(/[^a-z0-9]+/g, "-")}`;
}

/** Código U0N: carpeta padre si es demo multi-clase; si no, el propio fichero. */
function codigoDemoTeoria(archivo: MaterialArchivo): string | null {
  const trozos = archivo.rel.replace(/\\/g, "/").split("/");
  const padre = trozos.length >= 2 ? trozos[trozos.length - 2]! : null;
  if (padre && /^U\d+_/i.test(padre)) {
    return partesNombreMaterial(padre).codigo;
  }
  return partesNombreMaterial(archivo.nombre).codigo;
}

/** Alterna clara/oscura; fuerza la última franja clara. */
function esOscura(indice: number, total: number): boolean {
  if (total <= 0) return false;
  const dark = indice % 2 === 1;
  if (indice === total - 1 && dark) return false;
  return dark;
}

/**
 * Intro (índice) + descarga (si hay packs) + teoría + ejercicios + prácticas.
 */
export function TemaMaterial({
  paquete,
  temaTitulo,
  contextoUnidad,
  bandOffset = 0,
}: Props) {
  const conteos = contarPacks(paquete);
  const hayDescarga = Object.values(conteos).some((n) => n > 0);

  /** [offset] + material + [descarga] + N teorías + ejercicios + prácticas. */
  const totalBandas =
    bandOffset + 1 + (hayDescarga ? 1 : 0) + paquete.teoria.length + 2;
  const indiceMaterial = bandOffset;
  const indiceDescarga = bandOffset + 1;
  const indiceTeoria0 = bandOffset + 1 + (hayDescarga ? 1 : 0);
  const indiceEjercicios = indiceTeoria0 + paquete.teoria.length;
  const indicePracticas = indiceEjercicios + 1;

  return (
    <div className="s-tema-material">
      <SiteBand
        id="material"
        dark={esOscura(indiceMaterial, totalBandas)}
        labelledBy="titulo-material"
        className="scroll-mt-16"
      >
        <h2 id="titulo-material" className="s-band-heading">
          Material del tema
        </h2>
        <p className="s-muted mt-3 text-sm leading-relaxed s-tema-material-lead">
          Salta a descarga, ejercicios o a cada demo de teoría.
        </p>
        <nav
          className="s-tema-material-nav s-tema-acciones mt-6"
          aria-label="Secciones del material"
        >
          {hayDescarga ? (
            <a href="#material-descarga" className="s-btn-secondary">
              Descarga
            </a>
          ) : null}
          <a href="#material-ejercicios" className="s-btn-secondary">
            Ejercicios
          </a>
          <a href="#material-practicas" className="s-btn-secondary">
            Prácticas
          </a>
        </nav>
        {paquete.teoria.length > 0 ? (
          <div className="s-tema-material-indice mt-8">
            <h3
              id="titulo-material-indice"
              className="s-tema-material-indice-label"
            >
              Teoría
            </h3>
            <ul
              className="s-tema-material-indice-list"
              aria-labelledby="titulo-material-indice"
            >
              {paquete.teoria.map((archivo) => {
                const codigo = codigoDemoTeoria(archivo);
                return (
                  <li key={archivo.rel}>
                    <a
                      className="s-tema-material-indice-link"
                      href={`#${idTeoria(archivo)}`}
                    >
                      {codigo ? (
                        <span className="s-mono s-tema-material-indice-codigo">
                          {codigo}
                        </span>
                      ) : null}
                      <span>{etiquetaTeoriaLegible(archivo.rel)}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        ) : (
          <p className="s-muted mt-6 text-sm s-tema-material-lead">
            No hay ficheros de teoría en el material.
          </p>
        )}
      </SiteBand>

      {hayDescarga ? (
        <SiteBand
          id="material-descarga"
          dark={esOscura(indiceDescarga, totalBandas)}
          labelledBy="titulo-material-descarga"
          className="scroll-mt-16"
        >
          <h2
            id="titulo-material-descarga"
            className="s-band-heading"
          >
            Descarga
          </h2>
          <div className="mt-4">
            <MaterialDescargaPacks
              temaSlug={paquete.temaSlug}
              temaTitulo={temaTitulo}
              contextoUnidad={contextoUnidad}
              conteos={conteos}
            />
          </div>
        </SiteBand>
      ) : null}

      {paquete.teoria.map((archivo, i) => {
        const tituloId = `titulo-${idTeoria(archivo)}`;
        const etiqueta = etiquetaTeoriaLegible(archivo.rel);
        const codigoDemo = codigoDemoTeoria(archivo);
        return (
          <SiteBand
            key={archivo.rel}
            id={idTeoria(archivo)}
            dark={esOscura(indiceTeoria0 + i, totalBandas)}
            labelledBy={tituloId}
            className="scroll-mt-16"
          >
            {codigoDemo ? (
              <p className="s-muted s-mono text-sm">{codigoDemo}</p>
            ) : null}
            <h2
              id={tituloId}
              className="s-tema-material-h2 s-tema-material-h2--demo"
            >
              {etiqueta}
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

      <SiteBand
        id="material-ejercicios"
        dark={esOscura(indiceEjercicios, totalBandas)}
        labelledBy="titulo-material-ejercicios"
        className="scroll-mt-16"
      >
        <h2
          id="titulo-material-ejercicios"
          className="s-band-heading"
        >
          Ejercicios
        </h2>
        <p className="s-muted mt-3 text-sm leading-relaxed s-tema-material-lead">
          Empieza por el pendiente. En la barra del editor, Solución cambia a
          la versión resuelta. El pack de pendientes no incluye soluciones.
        </p>
        {paquete.ejercicios.length === 0 ? (
          <p className="mt-6 s-muted">No hay ejercicios emparejados.</p>
        ) : (
          <div className="mt-8 flex flex-col gap-10">
            {paquete.ejercicios.map((par) => (
              <section key={par.id} aria-label={par.titulo}>
                <h3 className="s-teoria-h3">{par.titulo}</h3>
                {par.objetivo ? (
                  <p className="s-muted mt-2 text-sm leading-relaxed">
                    {par.objetivo}
                  </p>
                ) : null}
                <MaterialCodigo
                  nombre={par.pendiente.nombre}
                  codigo={par.pendiente.codigo}
                  resuelto={
                    par.resuelto
                      ? {
                          nombre: par.resuelto.nombre,
                          codigo: par.resuelto.codigo,
                        }
                      : undefined
                  }
                />
              </section>
            ))}
          </div>
        )}
      </SiteBand>

      <SiteBand
        id="material-practicas"
        dark={esOscura(indicePracticas, totalBandas)}
        labelledBy="titulo-material-practicas"
        className="scroll-mt-16"
      >
        <h2
          id="titulo-material-practicas"
          className="s-band-heading"
        >
          Prácticas
        </h2>
        <p className="s-muted mt-3 text-sm leading-relaxed s-tema-material-lead">
          Proyectos de <span className="s-mono">practicas/</span>. Enunciado en
          PDF, próximamente.
        </p>
        {paquete.practicas.length === 0 ? (
          <p className="mt-6 s-muted">
            Este tema aún no tiene prácticas en el material.
          </p>
        ) : (
          <ul className="mt-8 flex flex-col gap-10">
            {paquete.practicas.map((pr) => (
              <li key={pr.id}>
                <h3 className="s-teoria-h3">{pr.titulo}</h3>
                <p className="s-muted s-mono text-sm">
                  Enunciado en PDF, próximamente
                </p>
                {pr.pendiente ? (
                  <div className="mt-4">
                    <MaterialCodigo
                      nombre={pr.pendiente.nombre}
                      codigo={pr.pendiente.codigo}
                      resuelto={
                        pr.resuelto
                          ? {
                              nombre: pr.resuelto.nombre,
                              codigo: pr.resuelto.codigo,
                            }
                          : undefined
                      }
                    />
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
        <p className="mt-10 s-tema-material-lead">
          <Link href="#material" className="s-link s-mono text-sm">
            Volver al material
          </Link>
        </p>
      </SiteBand>
    </div>
  );
}
