package ev3.ut7_persistenciajdbcapi.u02basesdatos.teoria.U04_CapasYDao;

import java.util.List;

/**
 * Contrato DAO de alumnos.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public interface AlumnoDao {
    void insertar(Alumno alumno);

    Alumno buscarPorId(int id);

    List<Alumno> listarActivos();

    boolean darDeBaja(int id);
}
