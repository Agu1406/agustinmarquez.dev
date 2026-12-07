package ev2.EX2.E14_ExamenRA246.E01_Producto;

import java.util.Locale;

/**
 * Enunciado: enunciado.md.
 *
 * OBJETIVO: clase Producto con toString precio a 2 decimales.
 *
 * SOLUCION: String.format(Locale.US, "%s:%.2f", nombre, precio).
 *
 * @author Agustin. A. Marquez. Pina
 * @since 07/12/2026
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Done {

    public static void main(String[] args) {
        ProductoResuelto pan;
        String verdict;

        pan = new ProductoResuelto("Pan", 1.5);
        verdict = "Pan:1.50".equals(pan.toString()) ? "OK" : "ERRO";
        System.out.println("toString Pan 1.5 -> \"" + pan + "\" [" + verdict + "]");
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
        return String.format(Locale.US, "%s:%.2f", nombre, precio);
    }
}
