package ev2.ut4_colecciones.u04repaso.teoria;

import java.util.ArrayList;
import java.util.Collections;
import java.util.Scanner;

/**
 * Teoria: repaso de arrays y listas de la UT4.
 *
 * Objetivo: comparar arrays, matrices y ArrayList en un mismo programa para
 * decidir cual conviene en cada caso.
 *
 * Resumen:
 *   - Array: tamano fijo, acceso por indice, admite primitivos ({@code int[]}).
 *   - Matriz: array de arrays, se recorre con dos bucles anidados (fila y columna).
 *   - ArrayList: tamano variable, solo objetos ({@code ArrayList<Integer>}),
 *     con {@code add}, {@code get}, {@code set}, {@code remove} y {@code size}.
 *   - {@code Collections.sort} ordena una lista; {@code Arrays.sort} un array.
 *
 * Practica en {@code ejercicios/pendientes} y {@code ejercicios/resueltos}, del E01 al E10.
 * Sigue en {@link U02_RepasoMapasSetsYRegex}.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U01_RepasoArraysYListas {

    private static void demoArray(Scanner teclado) {
        int[] notas = new int[3];
        int indice;
        int suma = 0;
        double media;

        System.out.println("--- Array: tamano fijo ---");
        for (indice = 0; indice < notas.length; indice++) {
            System.out.print("Nota " + (indice + 1) + ": ");
            notas[indice] = Integer.parseInt(teclado.nextLine());
            suma += notas[indice];
        }
        media = (double) suma / notas.length;
        System.out.println("Media de las notas: " + media);
    }

    private static void demoMatriz() {
        int[][] tabla = {{1, 2, 3}, {4, 5, 6}};
        int fila;
        int columna;
        int sumaFila;

        System.out.println("\n--- Matriz: suma por filas ---");
        for (fila = 0; fila < tabla.length; fila++) {
            sumaFila = 0;
            for (columna = 0; columna < tabla[fila].length; columna++) {
                sumaFila += tabla[fila][columna];
            }
            System.out.println("Fila " + fila + ": " + sumaFila);
        }
    }

    private static void demoArrayList() {
        ArrayList<String> nombres = new ArrayList<>();
        int posicion;

        System.out.println("\n--- ArrayList: tamano variable ---");
        nombres.add("Marta");
        nombres.add("Alberto");
        nombres.add("Zoe");
        System.out.println("Inicial: " + nombres);

        nombres.set(1, "Alejandro");
        nombres.remove(0);
        nombres.add("Carlos");
        Collections.sort(nombres);
        System.out.println("Tras set, remove, add y sort: " + nombres);

        for (posicion = 0; posicion < nombres.size(); posicion++) {
            System.out.println(posicion + " -> " + nombres.get(posicion));
        }
    }

    private static void demoFiltrarLista() {
        ArrayList<Integer> numeros = new ArrayList<>();
        ArrayList<Integer> pares = new ArrayList<>();
        int contador;

        System.out.println("\n--- Filtrar una lista ---");
        for (contador = 1; contador <= 8; contador++) {
            numeros.add(contador * 3);
        }
        for (int numero : numeros) {
            if (numero % 2 == 0) {
                pares.add(numero);
            }
        }
        System.out.println("Originales: " + numeros);
        System.out.println("Pares: " + pares);
    }

    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);

        demoArray(teclado);
        demoMatriz();
        demoArrayList();
        demoFiltrarLista();
    }
}
