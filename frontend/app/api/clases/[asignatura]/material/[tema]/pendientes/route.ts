import { NextResponse } from "next/server";
import { tieneMaterial } from "../../../../../../lib/teoria/material";

type Ctx = {
  params: Promise<{ asignatura: string; tema: string }>;
};

const ASIGNATURAS = new Set(["java", "cpp", "python"]);

/** Compat: redirige al ZIP de pendientes. */
export async function GET(req: Request, ctx: Ctx) {
  const { asignatura, tema } = await ctx.params;
  if (!ASIGNATURAS.has(asignatura) || !tieneMaterial(asignatura, tema)) {
    return NextResponse.json(
      { error: "Tema sin material de aula" },
      { status: 404 },
    );
  }
  const url = new URL(req.url);
  url.pathname = `/api/clases/${asignatura}/material/${tema}/zip`;
  url.searchParams.set("packs", "pendientes");
  return NextResponse.redirect(url, 308);
}
