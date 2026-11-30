package ev2.ut4_colecciones.u01arrays.ejercicios.resueltos;

/**
 * OBJETIVO: Crea un array de numeros enteros con 5 elementos y asignales valores. Crea una funcion
 * llamada mostrarArray que reciba el array como parametro y muestre todos sus valores usando un
 * bucle for. Llamala desde el main.
 *
 * Ejemplo: int[] ejemplo = new int[] {4, 6, 5, 7, 2}
 * El array tiene 5 casillas: una cosa es el valor de cada casilla y otra la posicion que ocupa.
 * Valores    = [4][6][5][7][2]
 * Posiciones = [0][1][2][3][4]
 *
 * SOLUCIÓN: mostrarArray recibe el array {4, 6, 5, 7, 2} y lo imprime. main solo prepara los datos
 * y llama a la funcion.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 14/06/2025
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E02_ArrayConFuncion_Resuelto {
    
    /**
     * Funcion que muestra todos los valores del array
     * @param array Array de enteros a mostrar
     */
    public static void mostrarArray(int[] array) {
        System.out.println("Valores del array:");
        for (int indice = 0; indice < array.length; indice++) {
            System.out.println("Posicion " + indice + ": " + array[indice]);
        }
    }
    
    public static void main(String[] args) {
        // Crear array de 5 elementos y asignar valores
        int[] numeros = {4, 6, 5, 7, 2};
        
        // Llamar a la funcion mostrarArray
        mostrarArray(numeros);
    }
}
