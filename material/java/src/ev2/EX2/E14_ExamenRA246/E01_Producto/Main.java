package ev2.EX2.E14_ExamenRA246.E01_Producto;

/**
 * Enunciado: enunciado.md.
 *
 * OBJETIVO: clase Producto con toString precio a 2 decimales.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 07/12/2026
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Main {

    public static void main(String[] args) {
        Producto pan;
        String verdict;

        pan = new Producto("Pan", 1.5);
        verdict = "Pan:1.50".equals(pan.toString()) ? "OK" : "ERRO";
        System.out.println("toString Pan 1.5 -> \"" + pan + "\" [" + verdict + "]");
    }
}

class Producto {
    String nombre;
    double precio;

    Producto(String nombre, double precio) {
        this.nombre = nombre;
        this.precio = precio;
    }

    @Override
    public String toString() {
        // Provisional: usa Locale.US y 2 decimales
        return nombre;
    }
}
