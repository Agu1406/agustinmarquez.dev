package ev2.ut4_colecciones.u01arrays.ejercicios.resueltos;

/**
 * OBJETIVO: Crea un array de numeros enteros con 6 elementos y asignales valores. Crea una funcion
 * llamada buscarMayor que reciba el array como parametro, use un bucle for y un if para encontrar
 * el numero mayor y retorne ese valor. Llamala desde el main y muestra el resultado.
 *
 * Ejemplo: int[] ejemplo = new int[] {4, 6, 5, 7, 2}
 * El array tiene 5 casillas: una cosa es el valor de cada casilla y otra la posicion que ocupa.
 * Valores    = [4][6][5][7][2]
 * Posiciones = [0][1][2][3][4]
 *
 * SOLUCIÓN: buscarMayor recorre el array y se queda con el mayor valor.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 14/06/2025
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E05_ArrayBuscarMayor_Resuelto {
    
    /**
     * Funcion que busca el mayor elemento del array
     * @param array Array de enteros
     * @return El mayor valor encontrado
     */
    public static int buscarMayor(int[] array) {
        int mayor = array[0]; // Inicializar con el primer elemento
        for (int indice = 1; indice < array.length; indice++) {
            if (array[indice] > mayor) {
                mayor = array[indice];
            }
        }
        return mayor;
    }
    
    public static void main(String[] args) {
        // Crear array de 6 elementos y asignar valores
        int[] numeros = {4, 6, 5, 7, 2, 9};
        
        // Llamar a la funcion y mostrar el resultado
        int mayor = buscarMayor(numeros);
        System.out.println("El numero mayor es: " + mayor);
    }
}
