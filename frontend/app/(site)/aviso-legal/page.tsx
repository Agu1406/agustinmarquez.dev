import type { Metadata } from "next";
import LegalPage from "../../components/LegalPage";
import { buildPageMetadata } from "../../lib/seo";
import { LEGAL, LICENCIA_IES_VENTURA, SITE } from "../../lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: "Aviso legal",
  description: `Datos del titular y condiciones de uso de ${SITE.domain}.`,
  path: "/aviso-legal",
});

export default function AvisoLegal() {
  return (
    <LegalPage title="Aviso legal">
      <h2>Titular del sitio web</h2>
      <p>
        En cumplimiento del artículo 10 de la Ley 34/2002, de servicios de la
        sociedad de la información y de comercio electrónico (LSSI-CE), se
        informa de los datos del titular de este sitio web:
      </p>
      <ul>
        <li>Titular: {LEGAL.titular}</li>
        <li>NIF: {LEGAL.nif}</li>
        <li>Domicilio: {LEGAL.domicilio}</li>
        <li>Actividad: {LEGAL.actividad}</li>
        <li>
          Correo electrónico:{" "}
          <a href={`mailto:${SITE.email}`} className="s-link">
            {SITE.email}
          </a>
        </li>
        <li>Dominio: {SITE.domain}</li>
      </ul>

      <h2>Objeto</h2>
      <p>
        Este sitio web es el portfolio profesional del titular y el canal de
        información y reserva de clases particulares de programación online.
        Muestra proyectos realizados, materiales de apoyo a las clases y un
        calendario de reserva (Cal.com embebido en esta web). No hay cobro de
        productos ni de clases a través de este sitio: el precio y la forma de
        pago se acuerdan al reservar o por WhatsApp. Por tanto no aplica una
        política de reembolso en esta web.
      </p>

      <h2>Condiciones de uso</h2>
      <p>
        El acceso y uso de este sitio web es libre y gratuito. El usuario se
        compromete a hacer un uso adecuado de los contenidos y a no emplearlos
        para actividades ilícitas o contrarias a la buena fe.
      </p>

      <h2>Propiedad intelectual</h2>
      <p>
        El diseño, el código y los textos de este sitio pertenecen a su
        titular, salvo que se indique lo contrario. Las marcas, logotipos y
        contenidos de los proyectos de terceros mostrados pertenecen a sus
        respectivos propietarios y se citan únicamente para describir el
        trabajo realizado.
      </p>
      <p>
        Tipografías utilizadas: Schibsted Grotesk y JetBrains Mono, ambas
        distribuidas bajo la licencia SIL Open Font License 1.1.
      </p>
      <p>
        Fotografías de stock (Pexels), usadas bajo la licencia de Pexels:
        franja «Para quién» en clases de Java, Mikhail Nilov; heroes de
        landings (carpeta heroes), cottonbro y Fotios Photos.
      </p>

      <h2>Licencia educativa IES Ventura Rodríguez</h2>
      <p>
        {LEGAL.titular} concede al {LICENCIA_IES_VENTURA.centro} un permiso
        gratuito, no exclusivo y limitado al uso educativo interno del centro
        sobre {LICENCIA_IES_VENTURA.alcance.toLowerCase()}.
      </p>
      <p>{LICENCIA_IES_VENTURA.exclusiones}.</p>
      <p>
        {LICENCIA_IES_VENTURA.atribucion}. {LICENCIA_IES_VENTURA.nota}.
      </p>

      <h2>Enlaces externos</h2>
      <p>
        Este sitio contiene enlaces a páginas de terceros. El titular no
        controla ni se responsabiliza de sus contenidos ni de sus políticas de
        privacidad.
      </p>

      <h2>Responsabilidad</h2>
      <p>
        El titular procura que la información sea correcta y esté actualizada,
        pero no garantiza la ausencia de errores ni la disponibilidad
        ininterrumpida del sitio.
      </p>

      <h2>Legislación aplicable</h2>
      <p>
        Este aviso se rige por la legislación española. Para cualquier
        controversia serán competentes los juzgados y tribunales que
        correspondan conforme a la normativa vigente.
      </p>
    </LegalPage>
  );
}
