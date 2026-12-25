/**
 * Catálogo completo de servicios (SSoT de `/servicios`).
 * Solo hechos afirmados por el titular; sin tarifas ni plazos inventados.
 */
export const SERVICIOS_CATALOGO = [
  {
    icon: "grafico" as const,
    name: "Diseño gráfico",
    text: "Identidad y piezas aplicadas: logotipos e isotipos, tarjetas, banners, material para camisetas u otra ropa, y gráficos de campaña.",
    detail:
      "Parto de lo que ya tienes (o de cero) y dejo archivos listos para imprimir o publicar. El alcance y el precio se cierran por escrito antes de producir.",
  },
  {
    icon: "redes" as const,
    name: "Piezas para redes",
    text: "Creatividades y formatos para publicar en redes: publicaciones, stories, cabeceras y packs coherentes con la marca.",
    detail:
      "Diseño de piezas y criterio visual. La frecuencia y el canal se acuerdan en el briefing.",
  },
  {
    icon: "webs" as const,
    name: "Diseño y desarrollo web",
    text: "Sitios para negocios locales y proyectos a medida: landings, corporativas y webs que se ven bien en móvil y escritorio.",
    detail:
      "Diseño y código en el mismo encargo cuando encaja. Legales, contacto usable y publicación en tu dominio. El proceso completo está en /proceso.",
  },
  {
    icon: "apps" as const,
    name: "Apps y multiplataforma",
    text: "Web app, PWA o app según el caso, con el mismo criterio de claridad que en las webs de cliente.",
    detail:
      "El stack y la plataforma se eligen con el objetivo (interno, clientes, tiendas). Sin promesas de plazos fijos en la web: se fijan en la propuesta.",
  },
  {
    icon: "clases" as const,
    name: "Clases de programación",
    text: "Clases particulares online desde Madrid, abiertas a toda España: ciclos, universidad y refuerzo, con temario, tests y reserva de hora.",
    detail:
      "Java es la ficha más completa (apuntes, tests, exámenes prácticos). El resto del catálogo, según cada materia. Reserva en /clases/reservar.",
  },
] as const;

export type ServicioIconId = (typeof SERVICIOS_CATALOGO)[number]["icon"];

/** Teaser de la home (`#servicios`): copy distinto del catálogo completo. */
export const HOME_SERVICIOS = {
  title: "Servicios",
  lead: "Diseño, producto digital y clases. El detalle está en la página de servicios.",
  items: [
    {
      icon: "webs" as const,
      name: "Encargos creativos y digitales",
      text: "Gráfico, redes, web y apps: el mismo criterio de claridad que ves en los proyectos publicados.",
      primaryHref: "/servicios",
      primaryLabel: "Ver servicios",
      secondaryHref: "/proceso",
      secondaryLabel: "Cómo encargar una web",
      secondaryExternal: false,
    },
    {
      icon: "clases" as const,
      name: "Clases de programación",
      text: "Particulares online, temario y reserva de hora. Empieza por el hub de materias.",
      primaryHref: "/clases",
      primaryLabel: "Ver clases",
      secondaryHref: "/clases/reservar",
      secondaryLabel: "Reservar hora",
      secondaryExternal: false,
    },
  ],
} as const;

export const SERVICIOS_PAGE = {
  title: "Diseño, web y clases en Madrid",
  lead: "Diseño gráfico, redes, webs, apps y clases de programación. Trabajo desde Madrid con clientes en toda España.",
  metaDescription:
    "Diseño gráfico, redes, web, apps multiplataforma y clases de programación online. Catálogo de servicios de Agustín Márquez en Madrid.",
} as const;
