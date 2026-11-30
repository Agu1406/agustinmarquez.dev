package ev1.ut2_controlflujometodos.u04metodos.ejercicios.resueltos;

import java.util.Scanner;

/**
 * OBJETIVO: Crea los metodos int maximoDeTres y minimoDeTres, y el metodo void mostrarRango, que
 * reciba ambos valores e imprima Rango: de X a Y. En main lee tres enteros.
 *
 * SOLUCIÓN: Cada metodo recibe los tres numeros y devuelve uno. mostrarRango no calcula nada: solo
 * presenta lo que recibe.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E68_MaximoMinimoDeTres_Resuelto {
    public static int maximoDeTres(int primero, int segundo, int tercero) {
        int mayor;
        mayor = primero;
        if (segundo > mayor) {
            mayor = segundo;
        }
        if (tercero > mayor) {
            mayor = tercero;
        }
        return mayor;
    }

    public static int minimoDeTres(int primero, int segundo, int tercero) {
        int menor;
        menor = primero;
        if (segundo < menor) {
            menor = segundo;
        }
        if (tercero < menor) {
            menor = tercero;
        }
        return menor;
    }

    public static void mostrarRango(int minimo, int maximo) {
        System.out.println("Rango: de " + minimo + " a " + maximo);
    }

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int primero;
        int segundo;
        int tercero;
        System.out.print("Primer numero: ");
        primero = teclado.nextInt();
        System.out.print("Segundo numero: ");
        segundo = teclado.nextInt();
        System.out.print("Tercer numero: ");
        tercero = teclado.nextInt();
        mostrarRango(minimoDeTres(primero, segundo, tercero), maximoDeTres(primero, segundo, tercero));
    }
}
