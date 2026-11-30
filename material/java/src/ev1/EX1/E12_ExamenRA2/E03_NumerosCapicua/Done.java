package ev1.EX1.E12_ExamenRA2.E03_NumerosCapicua;

import java.util.Scanner;

/**
 * Capicúa — resuelto.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class Done {
    static int invertir(int numero) {
        int invertido = 0;
        int resto;
        int trabajo = numero;
        while (trabajo > 0) {
            resto = trabajo % 10;
            invertido = invertido * 10 + resto;
            trabajo = trabajo / 10;
        }
        return invertido;
    }

    static boolean esCapicua(int numero) {
        return numero == invertir(numero);
    }

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int inicio = teclado.nextInt();
        int fin = teclado.nextInt();
        int actual;
        int total = 0;
        boolean primero = true;
        StringBuilder linea = new StringBuilder();

        if (inicio < 0 || inicio > fin) {
            System.out.println("Intervalo no válido");
            return;
        }

        actual = inicio;
        while (actual <= fin) {
            if (esCapicua(actual)) {
                if (!primero) {
                    linea.append(' ');
                }
                linea.append(actual);
                primero = false;
                total++;
            }
            actual++;
        }

        if (total == 0) {
            System.out.println("Ninguno");
        } else {
            System.out.println(linea.toString());
        }
        System.out.println("Total: " + total);
    }
}
