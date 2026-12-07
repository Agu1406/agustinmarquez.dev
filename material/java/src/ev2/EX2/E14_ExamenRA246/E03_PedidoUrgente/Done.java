package ev2.EX2.E14_ExamenRA246.E03_PedidoUrgente;

/**
 * Enunciado: enunciado.md.
 *
 * OBJETIVO: Pedido con array de 5, add y masCaro.
 *
 * SOLUCION: add si hay hueco; masCaro con &gt; estricto (empate = primero).
 *
 * @author Agustin. A. Marquez. Pina
 * @since 07/12/2026
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Done {

    public static void main(String[] args) {
        PedidoResuelto pedido;
        ProductoLinea caro;
        String verdict;

        pedido = new PedidoResuelto();
        pedido.add(new ProductoLinea("Pan", 1.5));
        pedido.add(new ProductoLinea("Leche", 2.0));
        pedido.add(new ProductoLinea("Huevos", 2.0));
        verdict = pedido.size() == 3 ? "OK" : "ERRO";
        System.out.println("add x3 -> size " + pedido.size() + " [" + verdict + "]");

        caro = pedido.masCaro();
        verdict = caro != null && "Leche".equals(caro.getNombre()) ? "OK" : "ERRO";
        System.out.println("masCaro -> "
                + (caro == null ? "null" : caro.getNombre())
                + " [" + verdict + "]");
    }
}

class ProductoLinea {
    private String nombre;
    private double precio;

    ProductoLinea(String nombre, double precio) {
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

class PedidoResuelto {
    private ProductoLinea[] lineas = new ProductoLinea[5];
    private int count;

    boolean add(ProductoLinea producto) {
        if (producto == null || count >= lineas.length) {
            return false;
        }
        lineas[count] = producto;
        count++;
        return true;
    }

    ProductoLinea masCaro() {
        int posicion;
        int indiceMaximo;

        if (count == 0) {
            return null;
        }
        indiceMaximo = 0;
        for (posicion = 1; posicion < count; posicion++) {
            if (lineas[posicion].getPrecio() > lineas[indiceMaximo].getPrecio()) {
                indiceMaximo = posicion;
            }
        }
        return lineas[indiceMaximo];
    }

    int size() {
        return count;
    }
}
