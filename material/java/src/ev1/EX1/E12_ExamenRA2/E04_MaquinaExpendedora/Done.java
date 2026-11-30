package ev1.EX1.E12_ExamenRA2.E04_MaquinaExpendedora;

import java.util.Scanner;

/**
 * Expendedora — resuelto.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Done {
    static boolean monedaValida(int valor) {
        return valor == 200 || valor == 100 || valor == 50 || valor == 20 || valor == 10 || valor == 5;
    }

    static void desglosar(int cambio) {
        int[] valores = {100, 50, 20, 10, 5};
        int resto = cambio;
        int indice = 0;
        int cantidad;
        while (indice < valores.length) {
            cantidad = resto / valores[indice];
            if (cantidad > 0) {
                System.out.println(cantidad + " x " + valores[indice]);
                resto = resto % valores[indice];
            }
            indice++;
        }
    }

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int precio = teclado.nextInt();
        int echado = 0;
        int moneda;
        int cambio;

        while (echado < precio) {
            moneda = teclado.nextInt();
            if (moneda == 0) {
                System.out.println("Operación cancelada. Devolución: " + echado + " céntimos");
                return;
            }
            if (!monedaValida(moneda)) {
                System.out.println("Moneda no válida: " + moneda);
            } else {
                echado += moneda;
            }
        }

        cambio = echado - precio;
        System.out.println("Producto entregado");
        System.out.println("Cambio: " + cambio + " céntimos");
        desglosar(cambio);
    }
}
