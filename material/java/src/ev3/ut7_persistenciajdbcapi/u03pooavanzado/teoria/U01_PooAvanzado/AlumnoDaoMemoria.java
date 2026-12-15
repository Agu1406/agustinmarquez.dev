package ev3.ut7_persistenciajdbcapi.u03pooavanzado.teoria.U01_PooAvanzado;

import java.util.ArrayList;
import java.util.List;

/**
 * DAO en memoria.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class AlumnoDaoMemoria implements AlumnoDao {
    private final List<String> nombres = new ArrayList<>();

    @Override
    public void guardar(String nombre) {
        nombres.add(nombre);
    }
}
