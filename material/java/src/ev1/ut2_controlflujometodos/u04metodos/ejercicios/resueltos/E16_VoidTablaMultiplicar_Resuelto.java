package ev1.ut2_controlflujometodos.u04metodos.ejercicios.resueltos;

import java.util.Scanner;

/**
 * OBJETIVO: Crea el metodo void mostrarTabla, que reciba un entero e imprima su tabla de
 * multiplicar del 1 al 10 con el formato 7 x 3 = 21. En main lee el numero.
 *
 * SOLUCIÓN: Un for recorre el multiplicador del 1 al 10 y cada vuelta imprime una linea de la
 * tabla.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E16_VoidTablaMultiplicar_Resuelto {
    public static void mostrarTabla(int numero) {
        int multiplicador;
        for (multiplicador = 1; multiplicador <= 10; multiplicador++) {
            System.out.println(numero + " x " + multiplicador + " = " + (numero * multiplicador));
        }
    }

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int numero;
        System.out.print("Numero: ");
        numero = teclado.nextInt();
        mostrarTabla(numero);
    }
}
