package ev2.ut4_colecciones.u01arrays.ejercicios.resueltos;

/**
 * OBJETIVO: Bloque Bi: practica 10 de arrays.
 *
 * SOLUCIÓN: Ejemplo del bloque Bi.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E80_Bi10_Resuelto {
    public static void main(String[] args) {
        int[][] matriz;
        int suma;
        matriz = new int[][] { { 1, 2 }, { 3, 4 } };
        suma = 0;
        for (int fila = 0; fila < matriz.length; fila++) {
            for (int columna = 0; columna < matriz[fila].length; columna++) {
                suma += matriz[fila][columna];
            }
        }
        System.out.println(suma);
    }
}
