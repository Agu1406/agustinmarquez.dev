package ev2.EX2.E14_ExamenRA246.E02_PrecioValido;

/**
 * Enunciado: enunciado.md.
 *
 * OBJETIVO: encapsular Producto; setPrecio y nombre validos.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 07/12/2026
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Main {

    public static void main(String[] args) {
        Producto ok;
        String verdict;

        ok = new Producto("Leche", 2.0);
        verdict = ok.getPrecio() == 2.0 ? "OK" : "ERRO";
        System.out.println("ok 2.0 -> " + ok.getPrecio() + " [" + verdict + "]");

        try {
            new Producto("Pan", -1);
            System.out.println("negativo -> sin excepcion [ERRO]");
        } catch (IllegalArgumentException ex) {
            verdict = "Precio negativo".equals(ex.getMessage()) ? "OK" : "ERRO";
            System.out.println("negativo -> IllegalArgumentException [" + verdict + "]");
        }
    }
}

class Producto {
    private String nombre;
    private double precio;

    Producto(String nombre, double precio) {
        // Provisional: valida y asigna
        this.nombre = nombre;
        this.precio = precio;
    }

    void setPrecio(double precio) {
        this.precio = precio;
    }

    String getNombre() {
        return nombre;
    }

    double getPrecio() {
        return precio;
    }
}
