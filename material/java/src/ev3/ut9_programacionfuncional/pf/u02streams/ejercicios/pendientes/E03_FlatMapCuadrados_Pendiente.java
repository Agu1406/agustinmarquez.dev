package ev3.ut9_programacionfuncional.pf.u02streams.ejercicios.pendientes;

import java.util.List;
import java.util.stream.Collectors;

/**
 * OBJETIVO: A partir de grupos (listas anidadas), aplana todos los enteros, eleva cada uno al
 * cuadrado y recolecta en lista que debes imprimir.
 * Salida esperada al ejecutar main:
 * [1, 4, 9, 16, 25]
 *
 * @author Agustin. A. Marquez. Pina
 * @since 03/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E03_FlatMapCuadrados_Pendiente {
    public static void main(String[] args) {
        List<List<Integer>> grupos = List.of(List.of(1, 2), List.of(3), List.of(4, 5));
        // TODO: flatMap a stream de enteros, map numero*numero, collect
    }
}
