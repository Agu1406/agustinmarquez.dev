package ev3.ut9_programacionfuncional.pf.u02streams.ejercicios.resueltos;

// asList
import java.util.Arrays;
// lista
import java.util.List;

/**
 * OBJETIVO: noneMatch sobre lista solo impares. Comprobar si ningun elemento es par. Origen: TPP
 * Hoja2 bloque2 ej.3.
 *
 * SOLUCIÓN: noneMatch sobre lista solo impares.
 * Salida al ejecutar main:
 * true
 *
 * @author Agustin. A. Marquez. Pina
 * @since 03/06/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E11_UniNoneMatchSinPares_Resuelto {
    public static void main(String[] args) {
        // impares
        java.util.List<Integer> nums = java.util.Arrays.asList(1, 3, 5, 7);
        // noneMatch
        boolean noneEven = nums.stream().noneMatch(n -> n % 2 == 0);
        // lista
        System.out.println(nums);
        // true
        System.out.println(noneEven);
    }
}
