package ev3.ut9_programacionfuncional.pf.u05repaso.ejercicios.resueltos;

// Tipo List y factory List.of para crear secuencias fijas de elementos.
import java.util.List;
// Collectors materializa el stream en coleccion, String u otro tipo segun el terminal elegido.
import java.util.stream.Collectors;

/**
 * OBJETIVO: De lista con repetidos obtiene unicos ordenados e imprime [1, 2, 3].
 *
 * SOLUCIÓN: Produce [1,2,3] e imprime. Conceptos: distinct + sorted; Orden natural Integer; Repaso
 * streams intermedios.
 * Salida al ejecutar main:
 * [1, 2, 3]
 *
 * @author Agustin. A. Marquez. Pina
 * @since 03/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E05_DistinctSorted_Resuelto {
    public static void main(String[] args) {
        // Lista con duplicados 3,1,3,2,1; distinct los eliminara antes de sorted.
        List<Integer> numeros = List.of(3, 1, 3, 2, 1);
        // distinct + sorted + collect produce [1,2,3] sin repeticiones en orden creciente.
        List<Integer> resultadoNumeros = numeros.stream().distinct().sorted().collect(Collectors.toList());
        // Muestra resultado transformado en consola (lista o valor segun el ejercicio).
        System.out.println(resultadoNumeros);
    }
}
