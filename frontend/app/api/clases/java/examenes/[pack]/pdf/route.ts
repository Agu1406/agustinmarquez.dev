import { NextResponse } from "next/server";
import fs from "node:fs";
import { rutaPdfExamenJava } from "../../../../../../lib/teoria/examenesJava";

type Props = { params: Promise<{ pack: string }> };

export async function GET(_request: Request, { params }: Props) {
  const { pack } = await params;
  const pdf = rutaPdfExamenJava(pack);
  if (!pdf) {
    return NextResponse.json(
      { error: "Enunciado PDF no encontrado" },
      { status: 404 },
    );
  }

  const bytes = fs.readFileSync(pdf.abs);
  return new NextResponse(new Uint8Array(bytes), {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${pdf.nombre}"`,
      "Cache-Control": "public, max-age=3600",
    },
  });
}
