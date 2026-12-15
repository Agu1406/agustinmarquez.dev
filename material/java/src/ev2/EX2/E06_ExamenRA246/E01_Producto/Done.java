package ev2.EX2.E06_ExamenRA246.E01_Producto;

/**
 * Enunciado: enunciado.md.
 *
 * OBJETIVO: clase Producto con toString precio a 2 decimales.
 *
 * SOLUCION: String.format("%s:%.2f", nombre, precio).
 *
 * @author Agustin. A. Marquez. Pina
 * @since 07/12/2026
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Done {

    public static void main(String[] args) {
        ProductoResuelto pan;

        pan = new ProductoResuelto("Pan", 1.5);
        System.out.println("toString Pan 1.5 -> \"" + pan + "\"");
    }
}

class ProductoResuelto {
    String nombre;
    double precio;

    ProductoResuelto(String nombre, double precio) {
        this.nombre = nombre;
        this.precio = precio;
    }

    @Override
    public String toString() {
        return String.format("%s:%.2f", nombre, precio);
    }
}
