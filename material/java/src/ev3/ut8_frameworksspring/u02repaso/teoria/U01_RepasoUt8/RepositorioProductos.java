package ev3.ut8_frameworksspring.u02repaso.teoria.U01_RepasoUt8;

import java.util.List;

/**
 * Contrato de la capa de datos.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public interface RepositorioProductos {
    void guardar(Producto producto);

    Producto buscar(String nombre);

    List<Producto> listarActivos();
}
