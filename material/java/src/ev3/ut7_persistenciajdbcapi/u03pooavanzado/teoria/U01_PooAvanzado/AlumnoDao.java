package ev3.ut7_persistenciajdbcapi.u03pooavanzado.teoria.U01_PooAvanzado;

/**
 * Contrato minimo de acceso a alumnos.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public interface AlumnoDao {
    void guardar(String nombre);
}
