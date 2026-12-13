package ev2.ut4_colecciones.u04repaso.ejercicios.resueltos;

import java.util.Scanner;

/**
 * OBJETIVO:Lee cinco enteros por teclado en un array y muestralos en orden inverso, del ultimo
 * al primero, sin crear un segundo array.
 *
 * SOLUCIÓN:El segundo for empieza en length - 1 y baja hasta 0 con indice--, de modo que
 * imprime las posiciones al reves sobre el mismo array.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E02_ArrayInvertido_Resuelto {
    public static void main(String[] args) {
        Scanner teclado;
        int[] numeros;
        teclado = new Scanner(System.in);
        numeros = new int[5];
        int indice;

        for (indice = 0; indice < numeros.length; indice++) {
            System.out.print("Numero " + (indice + 1) + ": ");
            numeros[indice] = Integer.parseInt(teclado.nextLine());
        }

        System.out.println("En orden inverso:");
        for (indice = numeros.length - 1; indice >= 0; indice--) {
            System.out.println(numeros[indice]);
        }
    }
}
