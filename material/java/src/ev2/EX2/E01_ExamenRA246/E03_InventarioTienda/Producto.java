package ev2.EX2.E01_ExamenRA246.E03_InventarioTienda;

/**
 * Producto.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio
 *      GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Producto {
    private String codigo;
    private double precio;
    private int stock;

    public Producto(String codigo, double precio, int stock) {
        this.codigo = codigo;
        this.precio = precio;
        this.stock = stock;
    }

    public String getCodigo() {
        return codigo;
    }

    public boolean vender(int unidades) {
        if (unidades > stock) {
            return false;
        }
        stock -= unidades;
        return true;
    }

    public void reponer(int unidades) {
        stock += unidades;
    }

    public double valor() {
        return stock * precio;
    }

    public int getStock() {
        return stock;
    }
}
