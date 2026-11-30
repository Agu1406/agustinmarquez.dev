package ev3.ut9_programacionfuncional.pf.u01lambda.ejercicios.resueltos;

// ArrayList importada porque removeIf y sort modifican la lista original, no una copia.
import java.util.ArrayList;
// Collections.sort ordena in-place; la lambda define el criterio de comparacion entre elementos.
import java.util.Collections;
// List.of fabrica listas inmutables de solo lectura, seguras como fuente de datos de prueba.
import java.util.List;

/**
 * OBJETIVO: Ordena ciudades ignorando mayusculas con Collections.sort y compareToIgnoreCase.
 * Imprime la lista.
 *
 * SOLUCIÓN: Ordena tres ciudades con compareToIgnoreCase e imprime secuencia case-insensitive.
 * Conceptos: compareToIgnoreCase en Comparator; Ordenacion estable respecto a reglas Unicode
 * ignorando case; Lista mutable ordenada in-place.
 * Salida al ejecutar main:
 * [Almeria, barcelona, cadiz]
 *
 * @author Agustin. A. Marquez. Pina
 * @since 03/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E10_SortIgnoreCase_Resuelto {
    public static void main(String[] args) {
        // Nombres con mayusculas distintas; el sort debe ignorar capitalizacion al comparar.
        List<String> ciudades = new ArrayList<>(List.of("barcelona", "Almeria", "cadiz"));
        // compareToIgnoreCase compara letras sin distinguir mayusculas/minusculas.
        Collections.sort(ciudades, (ciudadA, ciudadB) -> ciudadA.compareToIgnoreCase(ciudadB));
        // Imprime ciudades ya ordenadas alfabeticamente de forma case-insensitive.
        System.out.println(ciudades);
    }
}
