package ev2.ut4_colecciones.u02arraylistymapas.ejercicios.resueltos;

import java.util.HashSet;

/**
 * OBJETIVO: Llena un set, clear y comprueba size.
 *
 * SOLUCIÓN: clear deja el conjunto vacio.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E85_SetClear_Resuelto {

    public static void main(String[] args) {
            HashSet<Integer> nums = new HashSet<>();
                    nums.add(1);
                    nums.add(2);
                    nums.clear();
                    System.out.println(nums.size());
        }
}
