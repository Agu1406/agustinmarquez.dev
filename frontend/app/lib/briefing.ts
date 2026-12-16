/**
 * Copy y opciones del briefing de encargo (SSoT de `/briefing`).
 * Sin tarifas ni plazos inventados.
 */

export const BRIEFING_PAGE = {
  title: "Briefing de encargo",
  lead: "Cuéntame el negocio y lo que debe hacer la web. Con esto preparo alcance y presupuesto por escrito, sin compromiso.",
  metaDescription:
    "Briefing para encargar una web o un encargo creativo: negocio, público, objetivos y materiales. Formulario de Agustín Márquez en Madrid.",
} as const;

export const BRIEFING_TIPOS = [
  { value: "web", label: "Diseño y desarrollo web" },
  { value: "grafico", label: "Diseño gráfico" },
  { value: "redes", label: "Piezas para redes" },
  { value: "apps", label: "App o producto multiplataforma" },
  { value: "no-seguro", label: "Aún no lo tengo claro" },
] as const;

export const BRIEFING_ACCIONES = [
  { value: "llamar", label: "Que me llamen o escriban" },
  { value: "reservar", label: "Reservar cita u hora" },
  { value: "presupuesto", label: "Pedir presupuesto" },
  { value: "informar", label: "Informar del negocio" },
  { value: "otra", label: "Otra (lo indico en notas)" },
] as const;

export const BRIEFING_MATERIAL = [
  { value: "completo", label: "Tengo textos e imágenes" },
  { value: "parcial", label: "Tengo parte; falta el resto" },
  { value: "nada", label: "Aún no tengo material" },
] as const;

export type BriefingTipo = (typeof BRIEFING_TIPOS)[number]["value"];
export type BriefingAccion = (typeof BRIEFING_ACCIONES)[number]["value"];
export type BriefingMaterial = (typeof BRIEFING_MATERIAL)[number]["value"];
