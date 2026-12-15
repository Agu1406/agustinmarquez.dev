package ev3.ut7_persistenciajdbcapi.u02basesdatos.teoria.U04_CapasYDao;

import java.util.ArrayList;
import java.util.List;

/**
 * DAO de alumnos en memoria.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class AlumnoDaoMemoria implements AlumnoDao {
    private final List<Alumno> tabla = new ArrayList<>();

    @Override
    public void insertar(Alumno alumno) {
        tabla.add(alumno);
    }

    @Override
    public Alumno buscarPorId(int id) {
        for (Alumno fila : tabla) {
            if (fila.id == id) {
                return fila;
            }
        }
        return null;
    }

    @Override
    public List<Alumno> listarActivos() {
        List<Alumno> activos = new ArrayList<>();
        for (Alumno fila : tabla) {
            if (fila.activo) {
                activos.add(fila);
            }
        }
        return activos;
    }

    @Override
    public boolean darDeBaja(int id) {
        Alumno fila = buscarPorId(id);
        if (fila == null) {
            return false;
        }
        fila.activo = false;
        return true;
    }
}
