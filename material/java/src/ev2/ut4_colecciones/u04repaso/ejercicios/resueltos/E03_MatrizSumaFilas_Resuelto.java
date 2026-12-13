package ev2.ut4_colecciones.u04repaso.ejercicios.resueltos;

import java.util.Scanner;

/**
 * OBJETIVO:Lee por teclado los seis valores de una matriz de 2 filas y 3 columnas. Muestra la
 * suma de cada fila y la suma total.
 *
 * SOLUCIÓN:Dos for anidados (fila y columna) rellenan la matriz. Otro recorrido acumula
 * sumaFila, la muestra al terminar cada fila y la suma al total.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E03_MatrizSumaFilas_Resuelto {
    public static void main(String[] args) {
        Scanner teclado;
        int[][] matriz;
        int fila, columna, sumaFila, sumaTotal;
        teclado = new Scanner(System.in);
        matriz = new int[2][3];
        fila = 0;
        columna = 0;
        sumaFila = 0;
        sumaTotal = 0;

        for (fila = 0; fila < matriz.length; fila++) {
            for (columna = 0; columna < matriz[fila].length; columna++) {
                System.out.print("Valor [" + fila + "][" + columna + "]: ");
                matriz[fila][columna] = Integer.parseInt(teclado.nextLine());
            }
        }

        for (fila = 0; fila < matriz.length; fila++) {
            sumaFila = 0;
            for (columna = 0; columna < matriz[fila].length; columna++) {
                sumaFila += matriz[fila][columna];
            }
            System.out.println("Suma de la fila " + fila + ": " + sumaFila);
            sumaTotal += sumaFila;
        }
        System.out.println("Suma total: " + sumaTotal);
    }
}
