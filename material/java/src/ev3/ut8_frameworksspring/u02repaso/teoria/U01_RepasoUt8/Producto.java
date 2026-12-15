package ev3.ut8_frameworksspring.u02repaso.teoria.U01_RepasoUt8;

/**
 * Datos de un producto. La baja es logica: se inactiva, no se borra.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Producto {
    private final String nombre;
    private final double precioBase;
    private boolean activo;

    Producto(String nombre, double precioBase) {
        this.nombre = nombre;
        this.precioBase = precioBase;
        this.activo = true;
    }

    String getNombre() {
        return nombre;
    }

    double getPrecioBase() {
        return precioBase;
    }

    boolean isActivo() {
        return activo;
    }

    void inactivar() {
        this.activo = false;
    }
}
