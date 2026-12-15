package ev3.ut8_frameworksspring.u02repaso.teoria.U01_RepasoUt8;

/**
 * Capa de entrada: formatea la salida para el usuario.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
@Componente
public class ControladorProductos {
    private final ServicioProductos servicio;
    private final Configuracion configuracion;

    public ControladorProductos(ServicioProductos servicio, Configuracion configuracion) {
        this.servicio = servicio;
        this.configuracion = configuracion;
    }

    void mostrarCatalogo() {
        System.out.println("== " + configuracion.get("app.nombre", "Sin nombre") + " ==");
        for (Producto producto : servicio.catalogo()) {
            System.out.println(producto.getNombre() + " -> "
                    + String.format("%.2f", servicio.precioConIva(producto.getNombre())) + " EUR con IVA");
        }
    }

    ServicioProductos getServicio() {
        return servicio;
    }
}
