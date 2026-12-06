package ev2.EX2.E08_ExamenRA246.E03_InventarioTienda;

import java.util.Locale;
import java.util.Scanner;

/**
 * Inventario — resuelto.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio
 *      GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Done {
    static Producto buscar(Producto[] lista, String codigo) {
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
        teclado.useLocale(Locale.US);
        int cantidad = teclado.nextInt();
        Producto[] lista = new Producto[cantidad];
        int indice = 0;
        String linea;
        String[] partes;
        Producto encontrado;
        double valorTotal = 0;

        while (indice < cantidad) {
            lista[indice] = new Producto(teclado.next(), teclado.nextDouble(), teclado.nextInt());
            indice++;
        }
        teclado.nextLine();
        linea = teclado.nextLine();
        while (!linea.equals("FIN")) {
            partes = linea.split(" ");
            encontrado = buscar(lista, partes[1]);
            if (partes[0].equals("V")) {
                if (encontrado == null) {
                    System.out.println("No existe el producto " + partes[1]);
                } else if (!encontrado.vender(Integer.parseInt(partes[2]))) {
                    System.out
                            .println("Stock insuficiente de " + partes[1] + " (quedan " + encontrado.getStock() + ")");
                }
            } else if (partes[0].equals("R")) {
                if (encontrado == null) {
                    System.out.println("No existe el producto " + partes[1]);
                } else {
                    encontrado.reponer(Integer.parseInt(partes[2]));
                }
            }
            linea = teclado.nextLine();
        }
        indice = 0;
        while (indice < cantidad) {
            System.out.printf(Locale.US, "%s: %d unidades · %.2f €%n", lista[indice].getCodigo(),
                    lista[indice].getStock(), lista[indice].valor());
            valorTotal += lista[indice].valor();
            indice++;
        }
        System.out.printf(Locale.US, "Valor total: %.2f €%n", valorTotal);
    }
}
