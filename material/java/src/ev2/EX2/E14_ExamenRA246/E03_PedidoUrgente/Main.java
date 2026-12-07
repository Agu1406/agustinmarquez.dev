package ev2.EX2.E14_ExamenRA246.E03_PedidoUrgente;

/**
 * Enunciado: enunciado.md.
 *
 * OBJETIVO: Pedido con array de 5, add y masCaro.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 07/12/2026
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Main {

    public static void main(String[] args) {
        Pedido pedido;
        Producto caro;
        String verdict;

        pedido = new Pedido();
        pedido.add(new Producto("Pan", 1.5));
        pedido.add(new Producto("Leche", 2.0));
        pedido.add(new Producto("Huevos", 2.0));
        verdict = pedido.size() == 3 ? "OK" : "ERRO";
        System.out.println("add x3 -> size " + pedido.size() + " [" + verdict + "]");

        caro = pedido.masCaro();
        verdict = caro != null && "Leche".equals(caro.getNombre()) ? "OK" : "ERRO";
        System.out.println("masCaro -> "
                + (caro == null ? "null" : caro.getNombre())
                + " [" + verdict + "]");
    }
}

class Producto {
    private String nombre;
    private double precio;

    Producto(String nombre, double precio) {
        this.nombre = nombre;
        this.precio = precio;
    }

    String getNombre() {
        return nombre;
    }

    double getPrecio() {
        return precio;
    }
}

class Pedido {
    private Producto[] lineas = new Producto[5];
    private int count;

    boolean add(Producto producto) {
        return false;
    }

    Producto masCaro() {
        return null;
    }

    int size() {
        return count;
    }
}
