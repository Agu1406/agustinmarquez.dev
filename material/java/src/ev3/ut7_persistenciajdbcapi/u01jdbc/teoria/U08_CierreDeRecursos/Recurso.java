package ev3.ut7_persistenciajdbcapi.u01jdbc.teoria.U08_CierreDeRecursos;

/**
 * Recurso simulado AutoCloseable (abre / cierra).
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Recurso implements AutoCloseable {
    private final String nombre;

    Recurso(String nombre) {
        this.nombre = nombre;
        System.out.println("  abre " + nombre);
    }

    @Override
    public void close() {
        System.out.println("  cierra " + nombre);
    }
}
