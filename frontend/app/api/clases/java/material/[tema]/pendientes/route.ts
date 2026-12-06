import { NextResponse } from "next/server";
import {
  getMaterialPaquete,
  listarPendientesDescarga,
  tieneMaterialUt1,
} from "../../../../../../lib/teoria/materialJava";
import { buildZipStore } from "../../../../../../lib/zipStore";

type Ctx = { params: Promise<{ tema: string }> };

export async function GET(_req: Request, ctx: Ctx) {
  const { tema } = await ctx.params;
  if (!tieneMaterialUt1(tema)) {
    return NextResponse.json({ error: "Tema fuera del piloto UT1" }, { status: 404 });
  }

  const paquete = getMaterialPaquete(tema);
  if (!paquete) {
    return NextResponse.json({ error: "Material no encontrado" }, { status: 404 });
  }

  const pendientes = listarPendientesDescarga(paquete);
  if (pendientes.length === 0) {
    return NextResponse.json({ error: "No hay pendientes" }, { status: 404 });
  }

  const zip = buildZipStore(
    pendientes.map((archivo) => ({
      nombre: archivo.nombre,
      datos: Buffer.from(archivo.codigo, "utf8"),
    })),
  );

  return new NextResponse(new Uint8Array(zip), {
    status: 200,
    headers: {
      "Content-Type": "application/zip",
      "Content-Disposition": `attachment; filename="${tema}-pendientes.zip"`,
      "Cache-Control": "private, max-age=0, must-revalidate",
    },
  });
}
