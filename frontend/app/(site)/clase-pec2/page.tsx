import Link from "next/link";
import { SiteBand } from "../../../components/SiteBand";
import { CLASE_PEC2 } from "../../../lib/clasePec2";

/**
 * Página temporal para proyectar la clase PEC-2 (David).
 * noindex — no es entrega UNED.
 */
export default function ClasePec2Page() {
  const d = CLASE_PEC2;

  return (
    <div className="s-clase-pec2">
      <SiteBand labelledBy="titulo-clase-pec2">
        <p className="s-muted s-mono s-text-ui tracking-wider">
          Clase · UNED · Calidad del Software
        </p>
        <h1 id="titulo-clase-pec2" className="s-text-display mt-3 font-bold tracking-tight">
          {d.title}
        </h1>
        <p className="s-text-lead mt-4 max-w-3xl leading-relaxed">{d.lead}</p>
        <div className="s-aviso s-aviso--warn mt-8" role="note">
          <p className="s-aviso-titulo">{d.avisoTitulo}</p>
          <div className="s-aviso-cuerpo">
            <p>{d.avisoCuerpo}</p>
          </div>
        </div>
        <nav className="s-clase-pec2-toc mt-10" aria-label="Pasos de la clase">
          <ol className="s-proceso-list">
            {[
              ["#paso-subcar", "01", "Tus 3 subcaracterísticas"],
              ["#paso-historia", "02", "Empresa y herramienta"],
              ["#paso-criticas", "03", "Por qué son críticas"],
              ["#paso-definir", "04", "Definir la evaluación"],
              ["#paso-disenar", "05", "Diseñar métricas"],
              ["#paso-ejemplo", "06", "Ejemplo con números"],
              ["#paso-checklist", "07", "Qué hace David"],
            ].map(([href, num, label]) => (
              <li key={href} className="s-proceso-step">
                <div className="s-proceso-step-body">
                  <a className="s-link s-mono s-text-ui tracking-wider" href={href}>
                    {num} · {label}
                  </a>
                </div>
              </li>
            ))}
          </ol>
        </nav>
      </SiteBand>

      <SiteBand dark id="paso-subcar" labelledBy="titulo-paso-subcar">
        <h2 id="titulo-paso-subcar" className="s-band-heading">
          01 · Tus 3 subcaracterísticas
        </h2>
        <p className="s-text-lead mt-4 max-w-3xl mx-auto text-center leading-relaxed">
          Salieron del método del DNI. En la entrega solo valen estas tres.
        </p>
        <ul className="s-clase-pec2-cards mt-10">
          {d.subcaracteristicas.map((item, index) => (
            <li key={item.sub} className="s-clase-pec2-card">
              <p className="s-mono s-text-ui tracking-wider s-muted">
                {String(index + 1).padStart(2, "0")}
              </p>
              <p className="s-text-subhead mt-2 font-bold">{item.sub}</p>
              <p className="s-muted s-text-ui mt-1">{item.caracteristica}</p>
              <p className="s-text-body mt-4 leading-relaxed">
                <span className="s-mono s-text-ui">En cristiano: </span>
                {item.cristiano}
              </p>
            </li>
          ))}
        </ul>
      </SiteBand>

      <SiteBand id="paso-historia" labelledBy="titulo-paso-historia">
        <h2 id="titulo-paso-historia" className="s-band-heading">
          02 · Empresa y herramienta
        </h2>
        <div className="s-clase-pec2-prose mt-8 max-w-3xl mx-auto">
          <p className="s-text-subhead font-bold">{d.empresa.nombre}</p>
          <p className="s-text-lead mt-3 leading-relaxed">{d.empresa.queHace}</p>
          <p className="s-text-subhead mt-8 font-bold">
            Herramienta: {d.empresa.herramienta}
          </p>
          <p className="s-text-lead mt-3 leading-relaxed">{d.empresa.finalidad}</p>
        </div>
      </SiteBand>

      <SiteBand dark id="paso-criticas" labelledBy="titulo-paso-criticas">
        <h2 id="titulo-paso-criticas" className="s-band-heading">
          03 · Por qué son críticas
        </h2>
        <p className="s-text-lead mt-4 max-w-3xl mx-auto text-center leading-relaxed">
          «Importante en cualquier app» no vale. Aquí el fallo duele de verdad.
        </p>
        <ol className="s-proceso-list mt-10 max-w-3xl mx-auto">
          {d.criticas.map((c, index) => (
            <li key={c.titulo} className="s-proceso-step">
              <div className="s-proceso-step-body">
                <p className="s-mono s-text-ui tracking-wider s-muted">
                  {String(index + 1).padStart(2, "0")} · {c.titulo}
                </p>
                <p className="s-text-lead mt-2 leading-relaxed">{c.texto}</p>
              </div>
            </li>
          ))}
        </ol>
      </SiteBand>

      <SiteBand id="paso-definir" labelledBy="titulo-paso-definir">
        <h2 id="titulo-paso-definir" className="s-band-heading">
          04 · Definir la evaluación
        </h2>
        <p className="s-text-lead mt-4 max-w-3xl mx-auto text-center leading-relaxed">
          ISO/IEC 25040 · Actividad 1. Antes de medir, acotas el partido.
        </p>
        <ol className="s-proceso-list mt-10 max-w-3xl mx-auto">
          {d.definir.map((t, index) => (
            <li key={t.titulo} className="s-proceso-step">
              <div className="s-proceso-step-body">
                <p className="s-mono s-text-ui tracking-wider s-muted">
                  {String(index + 1).padStart(2, "0")} · {t.titulo}
                </p>
                <p className="s-text-lead mt-2 leading-relaxed">{t.texto}</p>
              </div>
            </li>
          ))}
        </ol>
      </SiteBand>

      <SiteBand dark id="paso-disenar" labelledBy="titulo-paso-disenar">
        <h2 id="titulo-paso-disenar" className="s-band-heading">
          05 · Diseñar métricas
        </h2>
        <p className="s-text-lead mt-4 max-w-3xl mx-auto text-center leading-relaxed">
          ISO/IEC 25040 · Actividad 2. Una métrica seria por subcaracterística.
        </p>
        <ul className="s-clase-pec2-metricas mt-10">
          {d.metricas.map((m) => (
            <li key={m.nombre} className="s-clase-pec2-metrica">
              <p className="s-mono s-text-ui tracking-wider s-muted">{m.sub}</p>
              <p className="s-text-subhead mt-2 font-bold">{m.nombre}</p>
              <p className="s-text-body mt-3 leading-relaxed">
                <strong>Fórmula: </strong>
                {m.formula}
              </p>
              <p className="s-text-body mt-2 leading-relaxed">
                <strong>Umbral: </strong>
                {m.umbral}
              </p>
              <p className="s-muted s-text-ui mt-3 leading-relaxed">
                Herramienta (tipo): {m.herramienta}
              </p>
            </li>
          ))}
        </ul>
      </SiteBand>

      <SiteBand id="paso-ejemplo" labelledBy="titulo-paso-ejemplo">
        <h2 id="titulo-paso-ejemplo" className="s-band-heading">
          06 · Ejemplo con números
        </h2>
        <p className="s-text-lead mt-4 max-w-3xl mx-auto text-center leading-relaxed">
          {d.ejemplo.titulo}
        </p>
        <ol className="s-proceso-list mt-10 max-w-3xl mx-auto">
          {d.ejemplo.pasos.map((paso, index) => (
            <li key={paso} className="s-proceso-step">
              <div className="s-proceso-step-body">
                <p className="s-mono s-text-ui tracking-wider s-muted">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <p className="s-text-lead mt-2 leading-relaxed">{paso}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="s-aviso s-aviso--info mt-10 max-w-3xl mx-auto" role="note">
          <p className="s-aviso-titulo">Límite de la conclusión</p>
          <div className="s-aviso-cuerpo">
            <p>{d.ejemplo.limite}</p>
          </div>
        </div>

        <h2
          id="titulo-paso-checklist"
          className="s-band-heading mt-16"
        >
          07 · Qué hace David
        </h2>
        <p
          id="paso-checklist"
          className="s-text-lead mt-4 max-w-3xl mx-auto text-center leading-relaxed"
        >
          Checklist antes de su PDF de entrega.
        </p>
        <ul className="s-clase-pec2-check mt-10 max-w-3xl mx-auto">
          {d.checklist.map((item) => (
            <li key={item} className="s-text-lead leading-relaxed">
              {item}
            </li>
          ))}
        </ul>
        <p className="s-muted s-text-ui mt-10 text-center">
          Enlaces útiles:{" "}
          {d.enlaces.map((e, i) => (
            <span key={e.href}>
              {i > 0 ? " · " : null}
              {e.href.startsWith("http") ? (
                <a
                  className="s-link"
                  href={e.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {e.label}
                </a>
              ) : (
                <Link className="s-link" href={e.href}>
                  {e.label}
                </Link>
              )}
            </span>
          ))}
        </p>
      </SiteBand>
    </div>
  );
}
