package ev2.ut4_colecciones.u03avanzadodatos.teoria.U07_Repaso;

/**
 * Caja generica de repaso.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 13/12/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Caja<T> {
    private T valor;

    void guardar(T v) {
        valor = v;
    }

    T obtener() {
        return valor;
    }
}
