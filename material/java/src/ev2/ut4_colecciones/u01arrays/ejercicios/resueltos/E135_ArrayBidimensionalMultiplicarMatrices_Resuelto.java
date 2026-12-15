package ev2.ut4_colecciones.u01arrays.ejercicios.resueltos;

/**
 * OBJETIVO: Multiplica dos matrices cuadradas del mismo tamano (A por B). El elemento
 * resultado[fila][columna] se calcula como la suma de A[fila][contador] * B[contador][columna]
 * para contador de 0 a N-1.
 *
 * A:            B:            A por B:
 * [1][2][3]     [1][0][0]     [1][2][3]
 * [4][5][6]     [0][1][0]     [4][5][6]
 * [7][8][9]     [0][0][1]     [7][8][9]
 *
 * SOLUCIÓN: Cada celda del producto es la suma de los productos de una fila de A por una columna
 * de B.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 14/06/2025
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E135_ArrayBidimensionalMultiplicarMatrices_Resuelto {
    
    /**
     * Devuelve la matriz resultado de multiplicar A por B.
     * Se asume que ambas son cuadradas y del mismo tamano.
     * @param matrizA Primera matriz
     * @param matrizB Segunda matriz
     * @return Nueva matriz con el producto A por B
     */
    public static int[][] multiplicarMatrices(int[][] matrizA, int[][] matrizB) {
        int tamano, acumulador, fila, columna, contador;
        int[][] resultado;
        tamano = matrizA.length;
        resultado = new int[tamano][tamano];

        for (fila = 0; fila < tamano; fila++) {
            for (columna = 0; columna < tamano; columna++) {
                acumulador = 0;
                for (contador = 0; contador < tamano; contador++) {
                    acumulador = acumulador + matrizA[fila][contador] * matrizB[contador][columna];
                }
                resultado[fila][columna] = acumulador;
            }
        }
        
        return resultado;
    }
    
    /**
     * Muestra una matriz por pantalla, una fila por linea.
     * @param matriz Matriz a mostrar
     */
    public static void mostrar(int[][] matriz) {
        for (int fila = 0; fila < matriz.length; fila++) {
            for (int columna = 0; columna < matriz[fila].length; columna++) {
                System.out.print(matriz[fila][columna] + "\t");
            }
            System.out.println();
        }
    }
    
    public static void main(String[] args) {
        int[][] matrizA = {
            {1, 2, 3},
            {4, 5, 6},
            {7, 8, 9}
        };
        
        int[][] matrizB = {
            {1, 0, 0},
            {0, 1, 0},
            {0, 0, 1}
        };
        
        System.out.println("Matriz A:");
        mostrar(matrizA);
        
        System.out.println("\nMatriz B (identidad):");
        mostrar(matrizB);
        
        System.out.println("\nA por B:");
        mostrar(multiplicarMatrices(matrizA, matrizB));
    }
}
