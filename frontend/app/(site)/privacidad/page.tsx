import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "../../components/LegalPage";
import { RETENTION } from "../../lib/retention";
import { buildPageMetadata } from "../../lib/seo";
import { LEGAL, SITE } from "../../lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: "Política de privacidad",
  description: `Cómo se tratan los datos personales en ${SITE.domain}.`,
  path: "/privacidad",
});

export default function Privacidad() {
  const mail = (
    <a href={`mailto:${SITE.email}`} className="s-link">
      {SITE.email}
    </a>
  );

  return (
    <LegalPage title="Política de privacidad">
      <h2>Responsable del tratamiento</h2>
      <ul>
        <li>Responsable: {LEGAL.titular}</li>
        <li>NIF: {LEGAL.nif}</li>
        <li>Domicilio: {LEGAL.domicilio}</li>
        <li>Correo electrónico: {mail}</li>
      </ul>

      <h2>Qué datos se tratan</h2>
      <p>
        No hay cuentas de usuario, comentarios ni herramientas de analítica o
        publicidad. No se recogen datos personales de forma automática más
        allá de los registros técnicos descritos abajo. Las excepciones son
        la reserva de clases con Cal.com, el formulario de consulta, el
        briefing, el formulario de derechos y el progreso local del temario,
        descritos abajo.
      </p>
      <ul>
        <li>
          <strong>Reservas de clases.</strong> En{" "}
          <Link href="/clases/reservar" className="s-link">
            /clases/reservar
          </Link>{" "}
          el calendario de Cal.com se carga al entrar (vista mensual
          embebida). En la ficha de cada materia de{" "}
          <Link href="/clases" className="s-link">
            clases
          </Link>{" "}
          el embed solo se pide si pulsas «Mostrar calendario». Los datos que
          escribes (nombre, correo, materia, notas y la hora elegida) se
          guardan en mi cuenta de Cal.com. Fuera de esas pantallas no se carga
          Cal.com.
        </li>
        <li>
          <strong>Formulario de consulta (Java).</strong> En{" "}
          <Link href="/clases/java#consulta-java" className="s-link">
            /clases/java
          </Link>{" "}
          puedes enviar nombre o seudónimo (opcional), correo, mensaje y, si
          quieres, un PDF o ZIP de hasta 3 MB. Esos datos se tratan para
          responderte; el fichero no se publica ni se reutiliza para otras
          finalidades. Hace falta aceptar esta política y declarar que tienes
          14 años o más.
        </li>
        <li>
          <strong>Briefing de encargo.</strong> En{" "}
          <Link href="/briefing" className="s-link">
            /briefing
          </Link>{" "}
          puedes enviar datos del negocio (nombre, correo, teléfono opcional,
          código postal, tipo de encargo, oferta, público, acción deseada,
          plazo, notas y, si lo aportas, un adjunto PDF o ZIP) para preparar
          alcance y presupuesto. Se tratan solo para responderte. Hace falta
          aceptar esta política y declarar que tienes 14 años o más.
        </li>
        <li>
          <strong>Formulario de derechos.</strong> En{" "}
          <Link href="/derechos" className="s-link">
            /derechos
          </Link>{" "}
          puedes enviar el derecho que pides, tu correo y un mensaje. Esos
          datos se tratan para atender la solicitud. Hace falta confirmar que
          has leído esta política y que tienes 14 años o más.
        </li>
        <li>
          <strong>Correos electrónicos.</strong> Si escribes a {mail} o usas
          el formulario de consulta, el de briefing o el de derechos, se
          tratarán tu dirección, el contenido del mensaje y, en su caso, el
          adjunto para responderte.
        </li>
        <li>
          <strong>Progreso del temario Java.</strong> En{" "}
          <Link href="/clases/java#temas-java" className="s-link">
            /clases/java
          </Link>{" "}
          puedes marcar temas como pendiente, en progreso o completado, y el
          panel lateral del temario recuerda si estaba abierto o cerrado. Eso
          se guarda solo en tu dispositivo (<code>localStorage</code>); no se
          envía a este servidor ni a terceros. Detalles en la{" "}
          <Link href="/cookies" className="s-link">
            política de cookies
          </Link>
          .
        </li>
        <li>
          <strong>Registros técnicos.</strong> El proveedor de alojamiento
          puede registrar datos como la dirección IP, la fecha y el navegador
          para garantizar la seguridad y el funcionamiento del servicio.
        </li>
      </ul>

      <h2>Finalidad y base jurídica</h2>
      <ul>
        <li>
          Responder a tus consultas: consentimiento o medidas
          precontractuales a petición tuya (art. 6.1.a y 6.1.b RGPD).
        </li>
        <li>
          Gestionar tu reserva de clase (confirmarla, recordártela, cambiarla o
          cancelarla): medidas precontractuales y ejecución del servicio que
          solicitas (art. 6.1.b RGPD).
        </li>
        <li>
          Seguridad del sitio: interés legítimo del responsable (art. 6.1.f
          RGPD).
        </li>
      </ul>

      <h2>Conservación</h2>
      <p>
        Los correos, el briefing de encargo, las solicitudes de derechos y los
        adjuntos de los formularios de consulta y de briefing se conservan{" "}
        {RETENTION.contact.years} años desde{" "}
        {RETENTION.contact.from} ({RETENTION.contact.basis}). Los datos de las reservas se conservan{" "}
        {RETENTION.bookings.years} años desde {RETENTION.bookings.from} (
        {RETENTION.bookings.basis}). Hoy este sitio no emite facturas. Si las
        hubiera, se conservarían {RETENTION.tax.years} años desde{" "}
        {RETENTION.tax.from} ({RETENTION.tax.basis}).
      </p>
      <p>
        Los registros técnicos se conservan {RETENTION.logs.text} (
        {RETENTION.logs.basis}), según la política del proveedor de
        alojamiento.
      </p>
      <p>
        Si pides la supresión, el mensaje deja de usarse. Si no hay base legal
        para conservarlo, se suprime o se anonimiza. Si la hay (esta política,
        la LSSI-CE o una obligación fiscal), se conserva solo lo cubierto por
        esa base, durante el plazo de arriba, y después se suprime o se
        anonimiza.
      </p>

      <h2>Destinatarios</h2>
      <p>
        No se ceden datos a terceros, salvo obligación legal. Los mensajes se
        gestionan a través del servicio de correo del titular y el sitio se
        sirve mediante un proveedor de alojamiento que actúa como encargado del
        tratamiento.
      </p>
      <p>
        Las reservas se gestionan con Cal.com, Inc. (San Francisco, Estados
        Unidos), que actúa como encargado del tratamiento de los datos de las
        reservas conforme a su{" "}
        <a
          href="https://cal.com/dpa"
          className="s-link"
          target="_blank"
          rel="noopener noreferrer"
        >
          contrato de encargo de tratamiento
          <span className="sr-only"> (se abre en una pestaña nueva)</span>
        </a>
        . Cal.com trata los datos en Estados Unidos y está adherida al Marco
        de Privacidad de Datos UE-EE. UU.; para lo que ese marco no cubre
        aplica las cláusulas contractuales tipo de la Comisión Europea. Puedes
        consultar su{" "}
        <a
          href="https://cal.com/privacy"
          className="s-link"
          target="_blank"
          rel="noopener noreferrer"
        >
          política de privacidad
          <span className="sr-only"> (se abre en una pestaña nueva)</span>
        </a>
        . Cal.com puede usar subencargados para el alojamiento, el correo o el
        vídeo; su lista está en el centro de confianza de Cal.com.
      </p>

      <h2>Tus derechos</h2>
      <p>
        Puedes ejercer los derechos de acceso, rectificación, supresión,
        oposición, limitación del tratamiento y portabilidad desde la página
        de <Link href="/derechos" className="s-link">derechos</Link> o
        escribiendo a {mail}. Responderé en un plazo máximo de un mes.
      </p>
      <p>
        Este sitio no envía correos comerciales ni boletines. No hay una lista
        de la que darse de baja. Si en el futuro hubiera una, cada mensaje
        incluiría un enlace para dejarla.
      </p>
      <p>
        Si consideras que tus derechos no han sido atendidos, puedes presentar
        una reclamación ante la Agencia Española de Protección de Datos
        (aepd.es).
      </p>

      <h2>Menores</h2>
      <p>
        Este sitio no está dirigido a menores de 14 años y no recoge de forma
        intencionada sus datos. Si el alumno es menor de edad, la reserva de
        clases la hace su madre, su padre o su tutor legal, que es quien
        facilita los datos de contacto. Cal.com tampoco admite datos de
        menores de 18 años de forma intencionada.
      </p>

      <h2>Cookies</h2>
      <p>
        Consulta la{" "}
        <Link href="/cookies" className="s-link">
          política de cookies
        </Link>
        .
      </p>
    </LegalPage>
  );
}
