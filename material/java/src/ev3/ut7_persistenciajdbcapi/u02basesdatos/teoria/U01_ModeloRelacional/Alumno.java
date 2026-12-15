package ev3.ut7_persistenciajdbcapi.u02basesdatos.teoria.U01_ModeloRelacional;

/**
 * Fila de la tabla alumnos (PK id, FK idCurso).
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Alumno {
    int id;
    int idCurso;
    String nombre;

    Alumno(int id, String nombre, int idCurso) {
        this.id = id;
        this.nombre = nombre;
        this.idCurso = idCurso;
    }
}
