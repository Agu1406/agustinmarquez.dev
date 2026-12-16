import type { Pec2FormulaKind } from "../lib/clasePec2";

/**
 * Fórmulas MathML de la memoria PEC-2 (sin KaTeX).
 */
export function Pec2FormulaMath({ kind }: { kind: Pec2FormulaKind }) {
  if (kind === "R") {
    return (
      <math
        className="s-clase-pec2-math"
        display="block"
        xmlns="http://www.w3.org/1998/Math/MathML"
      >
        <mrow>
          <mi>R</mi>
          <mo>=</mo>
          <mrow>
            <mo>(</mo>
            <mfrac>
              <msub>
                <mi>N</mi>
                <mtext>ok</mtext>
              </msub>
              <mi>N</mi>
            </mfrac>
            <mo>)</mo>
          </mrow>
          <mo>×</mo>
          <mn>100</mn>
        </mrow>
      </math>
    );
  }

  if (kind === "PR") {
    return (
      <math
        className="s-clase-pec2-math"
        display="block"
        xmlns="http://www.w3.org/1998/Math/MathML"
      >
        <mrow>
          <mi>PR</mi>
          <mo>=</mo>
          <mrow>
            <mo>(</mo>
            <mfrac>
              <msub>
                <mi>B</mi>
                <mtext>re</mtext>
              </msub>
              <msub>
                <mi>B</mi>
                <mtext>tot</mtext>
              </msub>
            </mfrac>
            <mo>)</mo>
          </mrow>
          <mo>×</mo>
          <mn>100</mn>
        </mrow>
      </math>
    );
  }

  if (kind === "S") {
    return (
      <math
        className="s-clase-pec2-math"
        display="block"
        xmlns="http://www.w3.org/1998/Math/MathML"
      >
        <mrow>
          <mi>S</mi>
          <mo>=</mo>
          <mn>1</mn>
          <mo>−</mo>
          <mfrac>
            <mrow>
              <mi>F</mi>
              <mo>+</mo>
              <mn>0.1</mn>
              <mo>·</mo>
              <mi>H</mi>
            </mrow>
            <msub>
              <mi>F</mi>
              <mtext>max</mtext>
            </msub>
          </mfrac>
        </mrow>
      </math>
    );
  }

  return (
    <math
      className="s-clase-pec2-math"
      display="block"
      xmlns="http://www.w3.org/1998/Math/MathML"
    >
      <mrow>
        <mi>R</mi>
        <mo>=</mo>
        <mrow>
          <mo>(</mo>
          <mfrac>
            <mn>31</mn>
            <mn>36</mn>
          </mfrac>
          <mo>)</mo>
        </mrow>
        <mo>×</mo>
        <mn>100</mn>
        <mo>≈</mo>
        <mn>86.1</mn>
        <mo>%</mo>
      </mrow>
    </math>
  );
}
