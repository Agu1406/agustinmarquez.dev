import { NextResponse } from "next/server";
import { tieneMaterial } from "../../../../../../lib/teoria/material";

type Ctx = { params: Promise<{ tema: string }> };

export async function GET(req: Request, ctx: Ctx) {
  const { tema } = await ctx.params;
  if (!tieneMaterial("java", tema)) {
    return NextResponse.json(
      { error: "Tema sin material de aula" },
      { status: 404 },
    );
  }
  const url = new URL(req.url);
  url.pathname = `/api/clases/java/material/${tema}/zip`;
  url.searchParams.set("packs", "pendientes");
  return NextResponse.redirect(url, 308);
}
