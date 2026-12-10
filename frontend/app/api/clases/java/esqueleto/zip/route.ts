import { NextResponse } from "next/server";
import { listarEsqueleto } from "../../../../../lib/teoria/esqueletoMaterial";
import { buildZipStore } from "../../../../../lib/zipStore";

export async function GET() {
  const entries = listarEsqueleto("java");
  if (!entries) {
    return NextResponse.json(
      { error: "Esqueleto Java no encontrado" },
      { status: 404 },
    );
  }

  const zip = buildZipStore(entries);
  return new NextResponse(new Uint8Array(zip), {
    status: 200,
    headers: {
      "Content-Type": "application/zip",
      "Content-Disposition": 'attachment; filename="java-esqueleto.zip"',
      "Cache-Control": "public, max-age=3600",
    },
  });
}
