import type { DetailedHTMLProps, HTMLAttributes } from "react";

type MathMLProps = DetailedHTMLProps<
  HTMLAttributes<HTMLElement> & {
    display?: "block" | "inline";
    xmlns?: string;
  },
  HTMLElement
>;

type MathMLChildProps = DetailedHTMLProps<HTMLAttributes<HTMLElement>, HTMLElement>;

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      math: MathMLProps;
      mrow: MathMLChildProps;
      mi: MathMLChildProps;
      mo: MathMLChildProps;
      mn: MathMLChildProps;
      mtext: MathMLChildProps;
      mfrac: MathMLChildProps;
      msub: MathMLChildProps;
      msup: MathMLChildProps;
      msubsup: MathMLChildProps;
    }
  }
}

export {};
