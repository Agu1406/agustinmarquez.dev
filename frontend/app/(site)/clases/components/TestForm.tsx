import type { ReactNode } from "react";

type ModoInicial = "ayuda" | "examen";

type ChoiceProps = {
  name: string;
  value: string;
  defaultChecked?: boolean;
  children: ReactNode;
};

function ChoiceTile({ name, value, defaultChecked, children }: ChoiceProps) {
  return (
    <label className="s-choice-tile">
      <input
        type="radio"
        name={name}
        value={value}
        defaultChecked={defaultChecked}
        className="sr-only"
      />
      <span>{children}</span>
    </label>
  );
}

/**
 * Formulario GET hacia el configurador de tests de una asignatura.
 *
 * @author Agu1406
 * @since 27/11/2026
 * @version 1.1.0
 */
export function TestForm({
  slug,
  modoInicial,
}: {
  slug: string;
  modoInicial: ModoInicial;
}) {
  return (
    <form
      action={`/clases/${slug}/test`}
      method="get"
      className="s-form mt-8 max-w-xl"
    >
      <fieldset className="s-form-field-choices">
        <legend>Qué preguntas</legend>
        <ChoiceTile name="tipo" value="ambas" defaultChecked>
          Teoría y práctica
        </ChoiceTile>
        <ChoiceTile name="tipo" value="teoria">
          Solo teoría
        </ChoiceTile>
        <ChoiceTile name="tipo" value="practica">
          Solo práctica
        </ChoiceTile>
      </fieldset>

      <fieldset className="s-form-field-choices">
        <legend>Modo</legend>
        <ChoiceTile name="modo" value="ayuda" defaultChecked={modoInicial === "ayuda"}>
          Ayuda: al contestar dice si está bien o mal y explica
        </ChoiceTile>
        <ChoiceTile name="modo" value="examen" defaultChecked={modoInicial === "examen"}>
          Examen: sin pistas hasta el final
        </ChoiceTile>
      </fieldset>

      <fieldset className="s-form-field-choices">
        <legend>Orden</legend>
        <ChoiceTile name="orden" value="aleatorio" defaultChecked>
          Desordenar preguntas y respuestas
        </ChoiceTile>
        <ChoiceTile name="orden" value="fijo">
          Dejar el orden del banco
        </ChoiceTile>
      </fieldset>

      <fieldset className="s-form-field-choices">
        <legend>Cronómetro</legend>
        <ChoiceTile name="cronometro" value="no" defaultChecked>
          Sin tiempo
        </ChoiceTile>
        <ChoiceTile name="cronometro" value="si">
          Contar el tiempo que tardo
        </ChoiceTile>
      </fieldset>

      <button type="submit" className="s-btn">
        Empezar
      </button>
    </form>
  );
}