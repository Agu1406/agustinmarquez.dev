import { NextResponse } from "next/server";
import {
  getMaterialPaquete,
  listarArchivosPorPacks,
  parsePacksQuery,
  tieneMaterial,
} from "../../../../../../lib/teoria/material";
import { buildZipStore } from "../../../../../../lib/zipStore";

type Ctx = { params: Promise<{ tema: string }> };

/** Ruta legacy Java; misma lógica que `/api/clases/[asignatura]/material/...`. */
export async function GET(req: Request, ctx: Ctx) {
  const { tema } = await ctx.params;
  if (!tieneMaterial("java", tema)) {
    return NextResponse.json(
      { error: "Tema sin material de aula" },
      { status: 404 },
    );
  }

  const paquete = getMaterialPaquete("java", tema);
  if (!paquete) {
    return NextResponse.json(
      { error: "Material no encontrado" },
      { status: 404 },
    );
  }

  const packs = parsePacksQuery(new URL(req.url).searchParams.get("packs"));
  if (packs.length === 0) {
    return NextResponse.json(
      {
        error:
          "Indica packs en la query (teoria,pendientes,resueltos,practicas)",
      },
      { status: 400 },
    );
  }

  const archivos = listarArchivosPorPacks(paquete, packs);
  if (archivos.length === 0) {
    return NextResponse.json(
      { error: "No hay ficheros en la selección" },
      { status: 404 },
    );
  }

  const zip = buildZipStore(
    archivos.map((archivo) => ({
      nombre: archivo.nombre,
      datos: Buffer.from(archivo.codigo, "utf8"),
    })),
  );

  const packSlug = packs.join("-");
  return new NextResponse(new Uint8Array(zip), {
    status: 200,
    headers: {
      "Content-Type": "application/zip",
      "Content-Disposition": `attachment; filename="${tema}-${packSlug}.zip"`,
      "Cache-Control": "private, max-age=0, must-revalidate",
    },
  });
}
