package ev2.ut4_colecciones.u03avanzadodatos.ejercicios.resueltos;

import java.util.Arrays;
import java.util.Scanner;

/**
 * OBJETIVO:Escribe un metodo generico static <T> void intercambiar(T[] datos, int posicionA,
 * int posicionB). Lee dos posiciones (0 a 3) por teclado y aplicalo a un Integer[] y a un
 * String[] de cuatro elementos, mostrando antes y despues.
 *
 * SOLUCIÓN:Con una variable auxiliar de tipo T se intercambian los dos elementos. Los genericos
 * no admiten int[] pero si Integer[], por eso el array de numeros usa la envolvente.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E07_IntercambiarGenerico_Resuelto {
    static <T> void intercambiar(T[] datos, int posicionA, int posicionB) {
        T auxiliar = datos[posicionA];

        datos[posicionA] = datos[posicionB];
        datos[posicionB] = auxiliar;
    }

    public static void main(String[] args) {
        Scanner teclado;
        Integer[] numeros;
        String[] letras;
        teclado = new Scanner(System.in);
        numeros = new Integer[] {10, 20, 30, 40};
        letras = new String[] {"A", "B", "C", "D"};
        int posicionA, posicionB;

        System.out.print("Posicion A (0-3): ");
        posicionA = Integer.parseInt(teclado.nextLine());
        System.out.print("Posicion B (0-3): ");
        posicionB = Integer.parseInt(teclado.nextLine());

        System.out.println("Antes: " + Arrays.toString(numeros) + " " + Arrays.toString(letras));
        intercambiar(numeros, posicionA, posicionB);
        intercambiar(letras, posicionA, posicionB);
        System.out.println("Despues: " + Arrays.toString(numeros) + " " + Arrays.toString(letras));
    }
}
