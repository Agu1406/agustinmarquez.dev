package ev3.ut8_frameworksspring.u01spring.teoria.U01_Spring;

/**
 * Clase con DI por constructor: recibe la dependencia desde fuera.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Notificador {
    private final Mensajero mensajero;

    Notificador(Mensajero mensajero) {
        this.mensajero = mensajero;
    }

    String avisar(String usuario, String texto) {
        return mensajero.enviar(usuario, texto);
    }
}
