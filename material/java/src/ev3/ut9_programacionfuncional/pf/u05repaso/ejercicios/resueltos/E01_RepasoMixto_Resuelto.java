package ev3.ut9_programacionfuncional.pf.u05repaso.ejercicios.resueltos;

// List.of fabrica listas inmutables de solo lectura, seguras como fuente de datos de prueba.
import java.util.List;

/**
 * OBJETIVO: Calcula suma de cuadrados de numeros mayores que 5 de la lista e imprime (6^2 + 8^2 +
 * 9^2 = 36+64+81=181).
 *
 * SOLUCIÓN: Filtra >5, eleva al cuadrado, suma con reduce e imprime 181. Conceptos: Combinacion
 * filter map reduce; Terminal reduce con Integer::sum; Repaso bloque Streams.
 * Salida al ejecutar main:
 * 181
 *
 * @author Agustin. A. Marquez. Pina
 * @since 03/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E01_RepasoMixto_Resuelto {
    public static void main(String[] args) {
        // Mezcla de valores; algunos superan 5 y seran contados por el filter.
        List<Integer> numeros = List.of(1, 3, 6, 8, 2, 9);
        // Pipeline completo: >5, cuadrado n*n, reduce suma en una sola expresion encadenada.
        int total = numeros.stream().filter(numero -> numero > 5).map(numero -> numero * numero).reduce(0, Integer::sum);
        // Muestra 181 = 6^2 + 8^2 + 9^2 tras filtrar numeros mayores que cinco.
        System.out.println(total);
    }
}
