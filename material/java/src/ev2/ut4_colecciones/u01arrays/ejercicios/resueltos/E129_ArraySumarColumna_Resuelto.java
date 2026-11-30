package ev2.ut4_colecciones.u01arrays.ejercicios.resueltos;

/**
 * OBJETIVO: Suma los elementos de una columna concreta recorriendo todas las filas y dejando la
 * columna fija.
 *
 * Columnas    [0][1][2][3]
 * Fila [0]    [ 1][ 2][ 3][ 4]
 * Fila [1]    [ 5][ 6][ 7][ 8]
 * Fila [2]    [ 9][10][11][12]
 * Suma columna 0: 15 / columna 1: 18 / columna 2: 21 / columna 3: 24
 *
 * SOLUCIÓN: Se recorren las filas con la columna fija. Las sumas de las columnas 0 a 3 son 15, 18,
 * 21 y 24.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 14/06/2025
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E129_ArraySumarColumna_Resuelto {
    
    /**
     * Suma todos los elementos de una columna concreta de la matriz.
     * @param matriz Matriz a recorrer
     * @param columna Indice de la columna que queremos sumar
     * @return Suma de los elementos de esa columna
     */
    public static int sumarColumna(int[][] matriz, int columna) {
        int suma = 0;
        for (int fila = 0; fila < matriz.length; fila++) {
            suma = suma + matriz[fila][columna];
        }
        return suma;
    }
    
    public static void main(String[] args) {
        int numeroDeColumnas;
        int suma;
        int[][] matriz = {
            {1, 2, 3, 4},
            {5, 6, 7, 8},
            {9, 10, 11, 12}
        };
        
        numeroDeColumnas = matriz[0].length;
        for (int columna = 0; columna < numeroDeColumnas; columna++) {
            suma = sumarColumna(matriz, columna);
            System.out.println("Suma de la columna " + columna + ": " + suma);
        }
    }
}
