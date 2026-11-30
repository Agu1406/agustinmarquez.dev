package ev1.ut2_controlflujometodos.u04metodos.ejercicios.resueltos;

import java.util.Scanner;

/**
 * OBJETIVO: Crea el metodo int maximoDeDos, que reciba dos enteros y devuelva el mayor. En main
 * lee los dos numeros e imprime el maximo.
 *
 * SOLUCIÓN: Con un if se decide cual es mayor y cada camino termina en un return. Todos los
 * caminos deben devolver un int.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E25_RetornaIntMaximo_Resuelto {
    public static int maximoDeDos(int primero, int segundo) {
        if (primero >= segundo) {
            return primero;
        }
        return segundo;
    }

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int primero;
        int segundo;
        System.out.print("Primer numero: ");
        primero = teclado.nextInt();
        System.out.print("Segundo numero: ");
        segundo = teclado.nextInt();
        System.out.println("Maximo: " + maximoDeDos(primero, segundo));
    }
}
