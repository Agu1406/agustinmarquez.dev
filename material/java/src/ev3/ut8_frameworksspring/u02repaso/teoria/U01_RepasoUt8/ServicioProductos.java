package ev3.ut8_frameworksspring.u02repaso.teoria.U01_RepasoUt8;

import java.util.List;

/**
 * Capa de negocio: valida y calcula. Depende del contrato, no de la implementacion.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
@Componente
public class ServicioProductos {
    private final RepositorioProductos repositorio;
    private final Configuracion configuracion;

    public ServicioProductos(RepositorioProductos repositorio, Configuracion configuracion) {
        this.repositorio = repositorio;
        this.configuracion = configuracion;
    }

    void alta(String nombre, double precioBase) {
        if (nombre == null || nombre.trim().isEmpty()) {
            throw new IllegalArgumentException("El nombre es obligatorio");
        }
        if (precioBase <= 0) {
            throw new IllegalArgumentException("El precio debe ser mayor que cero");
        }
        repositorio.guardar(new Producto(nombre, precioBase));
    }

    double precioConIva(String nombre) {
        Producto producto;
        double iva;

        producto = repositorio.buscar(nombre);
        if (producto == null) {
            throw new IllegalArgumentException("No existe el producto " + nombre);
        }
        iva = Double.parseDouble(configuracion.get("app.iva", "0"));
        return producto.getPrecioBase() * (1 + iva / 100);
    }

    void baja(String nombre) {
        Producto producto;

        producto = repositorio.buscar(nombre);
        if (producto != null) {
            producto.inactivar();
        }
    }

    List<Producto> catalogo() {
        return repositorio.listarActivos();
    }
}
