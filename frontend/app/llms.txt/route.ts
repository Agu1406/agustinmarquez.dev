import { CLASES, CLASES_HUB } from "../lib/clases";
import { CLASES_FOOTER_SLUGS } from "../lib/seo";
import { LEGAL, SITE } from "../lib/site";

/**
 * Convención llms.txt (low-cost; efecto en motores de IA no confirmado).
 * Solo hechos públicos alineados con el sitio.
 */
export function GET() {
  const destacadas = CLASES_FOOTER_SLUGS.map((slug) =>
    CLASES.find((clase) => clase.slug === slug),
  ).filter((clase): clase is (typeof CLASES)[number] => Boolean(clase));

  const lineasFichas = destacadas
    .map(
      (clase) =>
        `- [Clases de ${clase.nombre} online en Madrid](${SITE.url}/clases/${clase.slug}): ${clase.descripcion}`,
    )
    .join("\n");

  const body = `# ${SITE.domain}

> Portfolio de ${LEGAL.titular}: ${LEGAL.actividad}. Negocios locales en Madrid; clases particulares online desde Madrid (España).

## Oferta (intención)

- Servicios: diseño gráfico, redes, web, apps y clases → [Servicios](${SITE.url}/servicios)
- Clases: programación online en Madrid → [Clases](${SITE.url}/clases)
- Punta de lanza: clases particulares de Java online en Madrid → [Java](${SITE.url}/clases/java) (apuntes, tests, práctica)
- Conversión: [Reservar clase](${SITE.url}/clases/reservar)

## Sitio

- [Inicio](${SITE.url}/): portfolio, teaser de servicios y proyectos
- [Servicios](${SITE.url}/servicios): catálogo de oferta
- [Clases](${SITE.url}/clases): ${CLASES_HUB.title}
- [Reservar clase](${SITE.url}/clases/reservar): calendario embebido (Cal.com)
- [Contacto](${SITE.url}/contacto): formulario, correo, WhatsApp y redes

## Clases destacadas

${lineasFichas}

- [Ver todas las materias](${SITE.url}/clases)

## Contacto

- [Página de contacto](${SITE.url}/contacto)
- Email: ${SITE.email}
- WhatsApp: ${SITE.whatsappUrl}
- LinkedIn: ${SITE.linkedin}
- GitHub: ${SITE.github}

## Legal

- [Aviso legal](${SITE.url}/aviso-legal)
- [Privacidad](${SITE.url}/privacidad)
- [Cookies](${SITE.url}/cookies)
- [Derechos](${SITE.url}/derechos)
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
