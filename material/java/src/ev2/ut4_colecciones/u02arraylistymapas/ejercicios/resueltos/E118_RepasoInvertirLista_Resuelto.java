package ev2.ut4_colecciones.u02arraylistymapas.ejercicios.resueltos;

import java.util.ArrayList;
import java.util.Collections;

/**
 * OBJETIVO: Invierte ArrayList de tres enteros con Collections.reverse.
 *
 * SOLUCIÓN: Utilidad sobre lista mutable.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E118_RepasoInvertirLista_Resuelto {

    public static void main(String[] args) {
            ArrayList<Integer> nums = new ArrayList<>();
                    nums.add(1);
                    nums.add(2);
                    nums.add(3);
                    Collections.reverse(nums);
                    System.out.println(nums);
        }
}
