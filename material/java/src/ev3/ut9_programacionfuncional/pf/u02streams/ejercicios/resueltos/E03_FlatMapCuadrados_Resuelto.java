package ev3.ut9_programacionfuncional.pf.u02streams.ejercicios.resueltos;

// List y Collectors: estructura de datos y utilidades para cerrar pipelines stream.
import java.util.List;
// Collectors materializa el stream en coleccion, String u otro tipo segun el terminal elegido.
import java.util.stream.Collectors;

/**
 * OBJETIVO: A partir de grupos (listas anidadas), aplana todos los enteros, eleva cada uno al
 * cuadrado y recolecta en lista que debes imprimir.
 *
 * SOLUCIÓN: Convierte {@code List<List<Integer>>} en stream plano de cuadrados [1,4,9,16,25] e
 * imprime. Conceptos: flatMap vs map (uno aplana, otro no); Referencia List::stream; Transformacion
 * map n -> n * n.
 * Salida al ejecutar main:
 * [1, 4, 9, 16, 25]
 *
 * @author Agustin. A. Marquez. Pina
 * @since 03/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E03_FlatMapCuadrados_Resuelto {
    public static void main(String[] args) {
        // Estructura anidada List<List<Integer>>; flatMap la aplanara a un solo nivel.
        List<List<Integer>> grupos = List.of(List.of(1, 2), List.of(3), List.of(4, 5));
        // Primer stream contiene sublistas; cada una se abrira con flatMap(List::stream).
        List<Integer> cuadrados = grupos.stream()
        // flatMap convierte stream de listas en stream plano de enteros 1..5.
        .flatMap(List::stream)
        // map(n -> n*n) transforma cada entero aplanado en su cuadrado.
        .map(numero -> numero * numero)
        // collect(toList()) guarda todos los cuadrados en una nueva lista ordenada por pipeline.
        .collect(Collectors.toList());
        // Muestra [1, 4, 9, 16, 25]: cuadrados de 1, 2, 3, 4 y 5.
        System.out.println(cuadrados);
    }
}
