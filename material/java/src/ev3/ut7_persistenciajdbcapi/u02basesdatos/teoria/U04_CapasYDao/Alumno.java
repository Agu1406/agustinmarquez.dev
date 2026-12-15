package ev3.ut7_persistenciajdbcapi.u02basesdatos.teoria.U04_CapasYDao;

/**
 * Entidad alumno con baja logica ({@code activo}).
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Alumno {
    int id;
    String nombre;
    boolean activo = true;

    Alumno(int id, String nombre) {
        this.id = id;
        this.nombre = nombre;
    }
}
