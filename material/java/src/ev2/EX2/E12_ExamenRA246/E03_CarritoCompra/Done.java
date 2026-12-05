package ev2.EX2.E12_ExamenRA246.E03_CarritoCompra;

import java.util.Locale;
import java.util.Scanner;

/**
 * Carrito — resuelto.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 05/12/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Done {
    static Articulo buscar(Articulo[] carrito, String codigo) {
        int indice = 0;
        while (indice < carrito.length) {
            if (carrito[indice].getCodigo().equals(codigo)) {
                return carrito[indice];
            }
            indice++;
        }
        return null;
    }

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        teclado.useLocale(Locale.US);
        int cantidad = teclado.nextInt();
        Articulo[] carrito = new Articulo[cantidad];
        int indice = 0;
        String operacion;
        String codigo;
        int unidades;
        Articulo encontrado;
        double ticket = 0;

        while (indice < cantidad) {
            carrito[indice] = new Articulo(teclado.next(), teclado.nextDouble(), teclado.nextInt());
            indice++;
        }

        operacion = teclado.next();
        while (!operacion.equals("FIN")) {
            codigo = teclado.next();
            unidades = teclado.nextInt();
            encontrado = buscar(carrito, codigo);
            if (encontrado == null) {
                System.out.println("No existe el artículo " + codigo);
            } else if (operacion.equals("+")) {
                encontrado.sumar(unidades);
            } else if (operacion.equals("-")) {
                if (!encontrado.quitar(unidades)) {
                    System.out.println("Unidades insuficientes de " + codigo + " (quedan " + encontrado.getUnidades() + ")");
                }
            }
            operacion = teclado.next();
        }

        indice = 0;
        while (indice < cantidad) {
            System.out.printf(Locale.US, "%s: %d · %.2f €%n", carrito[indice].getCodigo(), carrito[indice].getUnidades(), carrito[indice].total());
            ticket += carrito[indice].total();
            indice++;
        }
        System.out.printf(Locale.US, "Ticket: %.2f €%n", ticket);
    }
}
