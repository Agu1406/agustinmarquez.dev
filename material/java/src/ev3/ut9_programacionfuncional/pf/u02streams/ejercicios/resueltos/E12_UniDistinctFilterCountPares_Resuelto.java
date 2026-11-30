package ev3.ut9_programacionfuncional.pf.u02streams.ejercicios.resueltos;

// asList
import java.util.Arrays;
// lista
import java.util.List;

/**
 * OBJETIVO: distinct + filter pares + count. Contar pares distintos en lista con repetidos. Origen:
 * TPP Hoja2 bloque2 ej.6.
 *
 * SOLUCIÓN: distinct + filter pares + count.
 * Salida al ejecutar main:
 * Cantidad de numeros pares distintos: 2
 *
 * @author Agustin. A. Marquez. Pina
 * @since 03/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E12_UniDistinctFilterCountPares_Resuelto {
    public static void main(String[] args) {
        // datos
        java.util.List<Integer> values = java.util.Arrays.asList(1, 2, 2, 3, 4, 4, 5);
        // pipeline
        long total = values.stream().distinct().filter(n -> n % 2 == 0).count();
        // salida
        System.out.println("Cantidad de numeros pares distintos: " + total);
    }
}
