package ev2.EX2.E12_ExamenRA246.E03_CarritoCompra;

/**
 * Artículo del carrito.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 05/12/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Articulo {
    private String codigo;
    private double precio;
    private int unidades;

    public Articulo(String codigo, double precio, int unidades) {
        this.codigo = codigo;
        this.precio = precio;
        this.unidades = unidades;
    }

    public String getCodigo() {
        return codigo;
    }

    public int getUnidades() {
        return unidades;
    }

    public void sumar(int cantidad) {
        unidades = unidades + cantidad;
    }

    public boolean quitar(int cantidad) {
        if (cantidad > unidades) {
            return false;
        }
        unidades = unidades - cantidad;
        return true;
    }

    public double total() {
        return precio * unidades;
    }
}
