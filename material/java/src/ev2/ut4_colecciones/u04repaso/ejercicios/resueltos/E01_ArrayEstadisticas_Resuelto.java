package ev2.ut4_colecciones.u04repaso.ejercicios.resueltos;

import java.util.Scanner;

/**
 * OBJETIVO:Lee cinco enteros por teclado en un array y muestra la suma, la media, el maximo y
 * el minimo.
 *
 * SOLUCIÓN:Un for rellena el array y acumula la suma. Se parte de maximo y minimo iguales al
 * primer elemento y un segundo recorrido los actualiza. La media es suma entre length usando un
 * double.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E01_ArrayEstadisticas_Resuelto {
    public static void main(String[] args) {
        Scanner teclado;
        int[] numeros;
        int indice, suma, maximo, minimo;
        double media;
        teclado = new Scanner(System.in);
        numeros = new int[5];
        indice = 0;
        suma = 0;
        maximo = 0;
        minimo = 0;
        media = 0;

        for (indice = 0; indice < numeros.length; indice++) {
            System.out.print("Numero " + (indice + 1) + ": ");
            numeros[indice] = Integer.parseInt(teclado.nextLine());
            suma += numeros[indice];
        }

        maximo = numeros[0];
        minimo = numeros[0];
        for (indice = 1; indice < numeros.length; indice++) {
            if (numeros[indice] > maximo) {
                maximo = numeros[indice];
            }
            if (numeros[indice] < minimo) {
                minimo = numeros[indice];
            }
        }
        media = (double) suma / numeros.length;

        System.out.println("Suma: " + suma);
        System.out.println("Media: " + media);
        System.out.println("Maximo: " + maximo);
        System.out.println("Minimo: " + minimo);
    }
}
