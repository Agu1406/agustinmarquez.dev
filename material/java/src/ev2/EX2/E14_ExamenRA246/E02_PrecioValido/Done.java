package ev2.EX2.E14_ExamenRA246.E02_PrecioValido;

/**
 * Enunciado: enunciado.md.
 *
 * OBJETIVO: encapsular Producto; setPrecio y nombre validos.
 *
 * SOLUCION: strip nombre; precio &lt; 0 lanza; getters private fields.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 07/12/2026
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Done {

    public static void main(String[] args) {
        ProductoResuelto ok;
        String verdict;

        ok = new ProductoResuelto("Leche", 2.0);
        verdict = ok.getPrecio() == 2.0 ? "OK" : "ERRO";
        System.out.println("ok 2.0 -> " + ok.getPrecio() + " [" + verdict + "]");

        try {
            new ProductoResuelto("Pan", -1);
            System.out.println("negativo -> sin excepcion [ERRO]");
        } catch (IllegalArgumentException ex) {
            verdict = "Precio negativo".equals(ex.getMessage()) ? "OK" : "ERRO";
            System.out.println("negativo -> IllegalArgumentException [" + verdict + "]");
        }
    }
}

class ProductoResuelto {
    private String nombre;
    private double precio;

    ProductoResuelto(String nombre, double precio) {
        String limpio;

        if (nombre == null) {
            throw new IllegalArgumentException("Nombre vacio");
        }
        limpio = nombre.strip();
        if (limpio.isEmpty()) {
            throw new IllegalArgumentException("Nombre vacio");
        }
        this.nombre = limpio;
        setPrecio(precio);
    }

    void setPrecio(double precio) {
        if (precio < 0) {
            throw new IllegalArgumentException("Precio negativo");
        }
        this.precio = precio;
    }

    String getNombre() {
        return nombre;
    }

    double getPrecio() {
        return precio;
    }
}
