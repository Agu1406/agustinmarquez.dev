import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "../../components/LegalPage";
import { buildPageMetadata } from "../../lib/seo";
import { SITE } from "../../lib/site";
import { PROGRESO_JAVA_KEY } from "../../lib/teoria/progresoLocal";
import { TEMARIO_RAIL_KEY } from "../../lib/teoria/temarioRail";

export const metadata: Metadata = buildPageMetadata({
  title: "Política de cookies",
  description: `Uso de cookies y almacenamiento local en ${SITE.domain}.`,
  path: "/cookies",
});

export default function Cookies() {
  return (
    <LegalPage title="Política de cookies">
      <h2>Qué son las cookies</h2>
      <p>
        Las cookies son pequeños archivos que un sitio web guarda en tu
        dispositivo. Sirven, por ejemplo, para recordar preferencias o medir
        el uso del sitio.
      </p>

      <h2>Cookies que usa este sitio</h2>
      <p>
        Este sitio no instala cookies propias, ni usa herramientas de
        analítica, publicidad o redes sociales incrustadas. Por eso no se
        muestra un banner de consentimiento: la normativa solo lo exige cuando
        se usan cookies no necesarias.
      </p>
      <p>
        Las tipografías se sirven desde este mismo dominio, sin conexión con
        servidores de terceros durante la visita.
      </p>

      <h2>Reserva de clases (Cal.com)</h2>
      <p>
        La única excepción es el calendario de reservas. En{" "}
        <Link href="/clases/reservar" className="s-link">
          /clases/reservar
        </Link>{" "}
        el booker de Cal.com se carga al entrar (vista mensual embebida). En la
        ficha de cada materia solo se pide al pulsar «Mostrar calendario».
        Fuera de eso no se pide nada a Cal.com. El calendario puede guardar
        cookies en el dominio cal.com; este sitio no escribe ninguna cookie
        propia al incrustarlo.
      </p>
      <p>
        En una carga real del calendario, Cloudflare (el CDN de Cal.com)
        escribe la cookie técnica <code>__cf_bm</code> (HttpOnly, Secure,
        SameSite=None, Partitioned, caduca en unos 30 minutos). Sirve para
        detectar tráfico automatizado y proteger el servicio. No es de
        analítica ni de publicidad. Según la política de Cal.com, la parte de
        reservas no usa cookies publicitarias de terceros; las de analítica y
        medición de anuncios solo están en su web de marketing.
      </p>
      <p>
        Si prefieres no cargarlo aquí, hay un enlace de respaldo para abrir
        Cal.com en una pestaña nueva. Más datos en la{" "}
        <a
          href="https://cal.com/privacy"
          className="s-link"
          target="_blank"
          rel="noopener noreferrer"
        >
          política de privacidad de Cal.com
          <span className="sr-only"> (se abre en una pestaña nueva)</span>
        </a>{" "}
        y en la{" "}
        <Link href="/privacidad" className="s-link">
          política de privacidad
        </Link>{" "}
        de este sitio.
      </p>

      <h2>Almacenamiento local del temario</h2>
      <p>
        En{" "}
        <Link href="/clases/java#temas-java" className="s-link">
          /clases/java
        </Link>{" "}
        puedes marcar cada tema como pendiente, en progreso o completado. Ese
        progreso se guarda solo en tu navegador con{" "}
        <code>localStorage</code> (clave por asignatura, p. ej.{" "}
        <code>{PROGRESO_JAVA_KEY}</code>). No es una cookie HTTP, no se envía al
        servidor y no se usa para analítica ni publicidad. Sirve para que el
        camino del temario recuerde lo que ya marcaste en este dispositivo.
      </p>
      <p>
        Puedes borrarlo con el enlace «Borrar progreso de este dispositivo» en
        la sección Temas, o borrando los datos de este sitio desde los ajustes
        del navegador.
      </p>
      <p>
        Al leer un apunte, el panel lateral del temario (abierto o cerrado) se
        recuerda en este dispositivo con <code>localStorage</code> (clave{" "}
        <code>{TEMARIO_RAIL_KEY}</code>). Es solo una preferencia de interfaz;
        no se envía al servidor ni se usa para analítica.
      </p>

      <h2>Cómo gestionar las cookies</h2>
      <p>
        Puedes bloquear o eliminar cookies y datos de sitios desde los ajustes
        de tu navegador.
      </p>

      <h2>Cambios</h2>
      <p>
        Si en el futuro se añade analítica u otros servicios que usen cookies
        no necesarias, esta página se actualizará y se solicitará tu
        consentimiento antes de activarlas.
      </p>
    </LegalPage>
  );
}
