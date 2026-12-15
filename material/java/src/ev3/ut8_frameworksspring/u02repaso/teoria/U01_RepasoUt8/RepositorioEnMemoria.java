package ev3.ut8_frameworksspring.u02repaso.teoria.U01_RepasoUt8;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * Implementacion en memoria. Podria cambiarse por JDBC sin tocar el servicio.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
@Componente
public class RepositorioEnMemoria implements RepositorioProductos {
    private final Map<String, Producto> productos = new HashMap<>();

    @Override
    public void guardar(Producto producto) {
        productos.put(producto.getNombre(), producto);
    }

    @Override
    public Producto buscar(String nombre) {
        return productos.get(nombre);
    }

    @Override
    public List<Producto> listarActivos() {
        List<Producto> activos;

        activos = new ArrayList<>();
        for (Producto producto : productos.values()) {
            if (producto.isActivo()) {
                activos.add(producto);
            }
        }
        return activos;
    }
}
