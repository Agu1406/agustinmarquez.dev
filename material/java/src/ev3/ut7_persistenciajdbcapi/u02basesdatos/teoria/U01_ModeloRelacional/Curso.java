package ev3.ut7_persistenciajdbcapi.u02basesdatos.teoria.U01_ModeloRelacional;

/**
 * Fila de la tabla cursos (PK id).
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Curso {
    int id;
    String nombre;

    Curso(int id, String nombre) {
        this.id = id;
        this.nombre = nombre;
    }
}
