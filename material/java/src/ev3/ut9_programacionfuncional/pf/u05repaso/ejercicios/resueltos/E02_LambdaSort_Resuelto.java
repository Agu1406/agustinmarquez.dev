package ev3.ut9_programacionfuncional.pf.u05repaso.ejercicios.resueltos;

// ArrayList mutable: permite sort in-place y reordenar elementos en memoria.
import java.util.ArrayList;
// Collections.sort ordena in-place; la lambda define el criterio de comparacion entre elementos.
import java.util.Collections;
// Tipo List y factory List.of para crear secuencias fijas de elementos.
import java.util.List;

/**
 * OBJETIVO: Ordena nums ascendente con Collections.sort y lambda; imprime [1, 5, 9].
 *
 * SOLUCIÓN: Ordena [5,1,9] e imprime [1,5,9]. Conceptos: Repaso lambda Comparator; Orden numerico
 * ascendente; Collections.sort.
 * Salida al ejecutar main:
 * [1, 5, 9]
 *
 * @author Agustin. A. Marquez. Pina
 * @since 03/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E02_LambdaSort_Resuelto {
    public static void main(String[] args) {
        // ArrayList mutable con tres enteros desordenados lista para Collections.sort.
        List<Integer> numeros = new ArrayList<>(List.of(5, 1, 9));
        // Lambda (a,b) -> a-b ordena de menor a mayor usando resta aritmetica.
        Collections.sort(numeros, (menor, mayor) -> menor - mayor);
        // Muestra resultado transformado en consola (lista o valor segun el ejercicio).
        System.out.println(numeros);
    }
}
