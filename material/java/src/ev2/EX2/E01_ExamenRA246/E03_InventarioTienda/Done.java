package ev2.EX2.E01_ExamenRA246.E03_InventarioTienda;
import java.util.Scanner;

/**
 * Inventario — resuelto.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Done {
    /** Busca un producto por codigo; null si no esta. */
    public static Producto buscar(Producto[] lista, String codigo) {
        int indice = 0;
        while (indice < lista.length) {
            if (lista[indice].getCodigo().equals(codigo)) {
                return lista[indice];
            }
            indice++;
        }
        return null;
    }

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        Producto[] lista;
        Producto encontrado;
        String linea, codigo, accion;
        String[] trozos;
        int cantidad, indice, stock, unidades;
        double precio, valorTotal;
        valorTotal = 0;

        cantidad = teclado.nextInt();
        lista = new Producto[cantidad];

        indice = 0;
        while (indice < cantidad) {
            codigo = teclado.next();
            precio = teclado.nextDouble();
            stock = teclado.nextInt();
            lista[indice] = new Producto(codigo, precio, stock);
            indice++;
        }

        teclado.nextLine();
        linea = teclado.nextLine();
        while (!linea.equals("FIN")) {
            trozos = linea.split(" ");
            accion = trozos[0];
            codigo = trozos[1];
            unidades = Integer.parseInt(trozos[2]);
            encontrado = buscar(lista, codigo);

            if (accion.equals("V")) {
                if (encontrado == null) {
                    System.out.println("No existe el producto " + codigo);
                } else if (!encontrado.vender(unidades)) {
                    System.out.println("Stock insuficiente de " + codigo + " (quedan " + encontrado.getStock() + ")");
                }
            } else if (accion.equals("R")) {
                if (encontrado == null) {
                    System.out.println("No existe el producto " + codigo);
                } else {
                    encontrado.reponer(unidades);
                }
            }
            linea = teclado.nextLine();
        }

        indice = 0;
        while (indice < cantidad) {
            System.out.printf("%s: %d unidades · %.2f €%n", lista[indice].getCodigo(),
                    lista[indice].getStock(), lista[indice].valor());
            valorTotal = valorTotal + lista[indice].valor();
            indice++;
        }
        System.out.printf("Valor total: %.2f €%n", valorTotal);
    }
}
