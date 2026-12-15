package ev3.ut8_frameworksspring.u01spring.teoria.U01_Spring;

/**
 * Implementacion concreta: email.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class EmailMensajero implements Mensajero {
    @Override
    public String enviar(String destino, String texto) {
        return "EMAIL a " + destino + ": " + texto;
    }
}
