package ev3.ut9_programacionfuncional.pf.u01lambda.ejercicios.resueltos;

// List.of
import java.util.List;

/**
 * OBJETIVO: Lambda en forEach sobre List. Imprimir cada numero en linea distinta. Origen: sesion1
 * ej.1.
 *
 * SOLUCIÓN: Lambda en forEach sobre List.
 * Salida al ejecutar main:
 * 3
 * 1
 * 4
 * 1
 * 5
 * 9
 *
 * @author Agustin. A. Marquez. Pina
 * @since 03/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E19_UniForEachImprimirNumeros_Resuelto {
    public static void main(String[] args) {
        // lista
        java.util.List<Integer> nums = java.util.List.of(3, 1, 4, 1, 5, 9);
        // forEach lambda
        nums.forEach(n -> System.out.println(n));
    }
}
