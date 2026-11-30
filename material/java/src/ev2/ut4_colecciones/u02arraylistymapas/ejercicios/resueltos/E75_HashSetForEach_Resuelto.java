package ev2.ut4_colecciones.u02arraylistymapas.ejercicios.resueltos;

import java.util.HashSet;

/**
 * OBJETIVO: Recorre un HashSet de enteros con for-each.
 *
 * SOLUCIÓN: Orden no garantizado en HashSet.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E75_HashSetForEach_Resuelto {

    public static void main(String[] args) {
            HashSet<Integer> nums = new HashSet<>();
                    nums.add(3);
                    nums.add(1);
                    nums.add(2);
                    for (Integer valor : nums) {
                        System.out.println(valor);
                    }
        }
}
