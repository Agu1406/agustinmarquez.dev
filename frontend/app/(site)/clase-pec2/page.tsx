import { Pec2FormulaMath } from "../../components/Pec2FormulaMath";
import { SiteBand } from "../../components/SiteBand";
import { CLASE_PEC2 } from "../../lib/clasePec2";

/**
 * Memoria PEC-2 formal (proyector). Modelo de clase — noindex.
 */
export default function ClasePec2Page() {
  const m = CLASE_PEC2;
  const p = m.portada;

  return (
    <div className="s-clase-pec2">
      <p className="s-clase-pec2-aviso-linea s-mono s-text-caption">{m.avisoLinea}</p>

      <SiteBand maxWidth="3xl" labelledBy="titulo-pec2-portada">
        <header className="s-clase-pec2-portada">
          <p className="s-muted s-mono s-text-ui tracking-wider">{p.titulación}</p>
          <p className="s-muted s-text-ui mt-2">
            {p.asignatura} · Curso {p.curso}
          </p>
          <h1
            id="titulo-pec2-portada"
            className="s-text-display mt-8 font-bold tracking-tight"
          >
            {p.titulo}
          </h1>
          <dl className="s-clase-pec2-meta mt-10">
            <div>
              <dt>Autor</dt>
              <dd>{p.autor}</dd>
            </div>
            <div>
              <dt>Documento identificativo</dt>
              <dd>{p.documento}</dd>
            </div>
            <div>
              <dt>Fichero</dt>
              <dd className="s-mono">{p.fichero}</dd>
            </div>
          </dl>
        </header>

        <nav className="s-clase-pec2-indice mt-14" aria-labelledby="titulo-indice">
          <h2 id="titulo-indice" className="s-text-subhead font-bold">
            Índice
          </h2>
          <ol className="s-clase-pec2-indice-lista mt-4">
            {m.indice.map((item) => (
              <li key={item.id}>
                <a className="s-link" href={`#${item.id}`}>
                  {item.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </SiteBand>

      <SiteBand dark maxWidth="3xl" id="sec-1" labelledBy="titulo-sec-1">
        <h2 id="titulo-sec-1" className="s-band-heading">
          1. Identificación y selección de subcaracterísticas
        </h2>
        <div className="s-clase-pec2-doc mt-8">
          <p>{m.identificacion.intro}</p>
          <ol className="s-clase-pec2-ol mt-4">
            {m.identificacion.pasos.map((paso) => (
              <li key={paso}>{paso}</li>
            ))}
          </ol>
          <p className="mt-6">{m.identificacion.resultado}</p>
          <div className="s-clase-pec2-table-wrap mt-6">
            <table className="s-clase-pec2-table">
              <thead>
                <tr>
                  <th scope="col">Grupo</th>
                  <th scope="col">Característica</th>
                  <th scope="col">Subcaracterística</th>
                </tr>
              </thead>
              <tbody>
                {m.identificacion.filas.map((fila) => (
                  <tr key={fila.grupo}>
                    <td className="s-mono">{fila.grupo}</td>
                    <td>{fila.caracteristica}</td>
                    <td>{fila.sub}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-6">{m.identificacion.nota}</p>
        </div>
      </SiteBand>

      <SiteBand maxWidth="3xl" id="sec-2" labelledBy="titulo-sec-2">
        <h2 id="titulo-sec-2" className="s-band-heading">
          2. Planteamiento del problema
        </h2>
        <div className="s-clase-pec2-doc mt-8">
          <h3 className="s-text-subhead font-bold">{m.problema.empresaTitulo}</h3>
          <p className="mt-3">{m.problema.empresa}</p>
          <h3 className="s-text-subhead font-bold mt-8">{m.problema.herramientaTitulo}</h3>
          <p className="mt-3">{m.problema.finalidad}</p>
          <h3 className="s-text-subhead font-bold mt-8">{m.problema.funcionesTitulo}</h3>
          <ul className="s-clase-pec2-ul mt-3">
            {m.problema.funciones.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
          <h3 className="s-text-subhead font-bold mt-8">{m.problema.arquitecturaTitulo}</h3>
          <ul className="s-clase-pec2-ul mt-3">
            {m.problema.arquitectura.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        </div>
      </SiteBand>

      <SiteBand dark maxWidth="3xl" id="sec-3" labelledBy="titulo-sec-3">
        <h2 id="titulo-sec-3" className="s-band-heading">
          3. Criticidad de las subcaracterísticas seleccionadas
        </h2>
        <div className="s-clase-pec2-doc mt-8">
          <p>{m.criticas.intro}</p>
          {m.criticas.items.map((item) => (
            <div key={item.titulo} className="mt-8">
              <h3 className="s-text-subhead font-bold">{item.titulo}</h3>
              <p className="mt-3">{item.texto}</p>
            </div>
          ))}
        </div>
      </SiteBand>

      <SiteBand maxWidth="3xl" id="sec-4" labelledBy="titulo-sec-4">
        <h2 id="titulo-sec-4" className="s-band-heading">
          4. ISO/IEC 25040 — Actividad 1: Definir la evaluación
        </h2>
        <div className="s-clase-pec2-doc mt-8">
          <p>{m.actividad1.intro}</p>
          {m.actividad1.tareas.map((tarea) => (
            <div key={tarea.titulo} className="mt-8">
              <h3 className="s-text-subhead font-bold">{tarea.titulo}</h3>
              {"texto" in tarea && tarea.texto ? (
                <p className="mt-3">{tarea.texto}</p>
              ) : null}
              {"roles" in tarea && tarea.roles ? (
                <div className="s-clase-pec2-table-wrap mt-4">
                  <table className="s-clase-pec2-table">
                    <thead>
                      <tr>
                        <th scope="col">Rol</th>
                        <th scope="col">Quién</th>
                      </tr>
                    </thead>
                    <tbody>
                      {tarea.roles.map((r) => (
                        <tr key={r.rol}>
                          <td>{r.rol}</td>
                          <td>{r.quien}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : null}
            </div>
          ))}
        </div>
      </SiteBand>

      <SiteBand dark maxWidth="3xl" id="sec-5" labelledBy="titulo-sec-5">
        <h2 id="titulo-sec-5" className="s-band-heading">
          5. ISO/IEC 25040 — Actividad 2: Diseñar la evaluación
        </h2>
        <div className="s-clase-pec2-doc mt-8">
          <p>{m.actividad2.intro}</p>
          {m.actividad2.metricas.map((met, index) => (
            <article key={met.nombre} className="s-clase-pec2-metrica-block mt-10">
              <h3 className="s-text-subhead font-bold">
                5.{index + 1}. {met.sub}
              </h3>
              <p className="mt-3">
                <strong>Métrica: </strong>
                {met.nombre}
              </p>
              <div className="mt-2">
                <strong>Definición / fórmula: </strong>
                <div className="s-clase-pec2-formula mt-2">
                  <Pec2FormulaMath kind={met.formulaKind} />
                </div>
                <p className="mt-2">{met.formulaExplicacion}</p>
              </div>
              <p className="mt-2">
                <strong>Datos necesarios: </strong>
                {met.datos}
              </p>
              <p className="mt-2">
                <strong>Tipo de herramienta: </strong>
                {met.herramienta}
              </p>
              <p className="mt-2">
                <strong>Condiciones de medida: </strong>
                {met.condiciones}
              </p>
              <p className="mt-2">
                <strong>Umbral / regla de decisión: </strong>
                {met.umbral}
              </p>
            </article>
          ))}
          <p className="mt-10">{m.actividad2.valoracion}</p>
        </div>
      </SiteBand>

      <SiteBand maxWidth="3xl" id="sec-6" labelledBy="titulo-sec-6">
        <h2 id="titulo-sec-6" className="s-band-heading">
          6. Ejemplo práctico de aplicación de una métrica
        </h2>
        <div className="s-clase-pec2-doc mt-8">
          <p>{m.ejemplo.intro}</p>
          <h3 className="s-text-subhead font-bold mt-8">{m.ejemplo.tomaDatosTitulo}</h3>
          <ol className="s-clase-pec2-ol mt-3">
            {m.ejemplo.tomaDatos.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
          <h3 className="s-text-subhead font-bold mt-8">{m.ejemplo.datosTitulo}</h3>
          <ul className="s-clase-pec2-ul mt-3">
            {m.ejemplo.datos.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <h3 className="s-text-subhead font-bold mt-8">{m.ejemplo.calculoTitulo}</h3>
          <div className="s-clase-pec2-formula mt-3">
            <Pec2FormulaMath kind={m.ejemplo.formulaKind} />
          </div>
          <p className="mt-2">{m.ejemplo.calculoExplicacion}</p>
          <h3 className="s-text-subhead font-bold mt-8">{m.ejemplo.decisionTitulo}</h3>
          <p className="mt-3">{m.ejemplo.decision}</p>
          <h3 className="s-text-subhead font-bold mt-8">{m.ejemplo.limitesTitulo}</h3>
          <ul className="s-clase-pec2-ul mt-3">
            {m.ejemplo.limites.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="s-muted s-text-ui mt-14">{m.pie.normas}</p>
        </div>
      </SiteBand>
    </div>
  );
}
