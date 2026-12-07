import { NextResponse } from "next/server";
import { tieneMaterialJava } from "../../../../../../lib/teoria/materialJava";

type Ctx = { params: Promise<{ tema: string }> };

/** Compat: redirige al ZIP con packs=pendientes. */
export async function GET(_req: Request, ctx: Ctx) {
  const { tema } = await ctx.params;
  if (!tieneMaterialJava(tema)) {
    return NextResponse.json(
      { error: "Tema sin material de aula" },
      { status: 404 },
    );
  }

  const url = new URL(_req.url);
  url.pathname = `/api/clases/java/material/${tema}/zip`;
  url.searchParams.set("packs", "pendientes");
  return NextResponse.redirect(url, 307);
}
