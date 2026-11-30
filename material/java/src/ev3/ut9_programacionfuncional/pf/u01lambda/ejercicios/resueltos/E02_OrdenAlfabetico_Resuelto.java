package ev3.ut9_programacionfuncional.pf.u01lambda.ejercicios.resueltos;

// ArrayList: coleccion que permite cambiar tamano y orden; necesaria para sort in-place.
import java.util.ArrayList;
// Collections.sort ordena in-place; la lambda define el criterio de comparacion entre elementos.
import java.util.Collections;
// List.of fabrica listas inmutables de solo lectura, seguras como fuente de datos de prueba.
import java.util.List;

/**
 * OBJETIVO: Ordena la lista nombres alfabeticamente con Collections.sort y una lambda que use
 * compareTo. Imprime la lista resultante.
 *
 * SOLUCIÓN: Toma cuatro nombres desordenados, los ordena con (nombreA, nombreB) ->
 * nombreA.compareTo(nombreB) e imprime la secuencia ordenada. Conceptos: Comparator basado en
 * compareTo; Orden natural de String (Unicode); Sort in-place sobre ArrayList.
 * Salida al ejecutar main:
 * [Ana, Luis, Marta, Zoe]
 *
 * @author Agustin. A. Marquez. Pina
 * @since 03/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E02_OrdenAlfabetico_Resuelto {
    public static void main(String[] args) {
        // Cuatro nombres en orden aleatorio; la lambda los reordenara alfabeticamente.
        List<String> nombres = new ArrayList<>(List.of("Zoe", "Ana", "Luis", "Marta"));
        // compareTo implementa orden lexicografico Unicode entre dos String.
        Collections.sort(nombres, (nombreA, nombreB) -> nombreA.compareTo(nombreB));
        // Salida final en consola para contrastar con la respuesta esperada del ejercicio.
        System.out.println(nombres);
    }
}
