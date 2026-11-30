package ev2.ut4_colecciones.u02arraylistymapas.ejercicios.resueltos;

import java.util.HashSet;

/**
 * OBJETIVO: Muestra el boolean de add al repetir el mismo elemento.
 *
 * SOLUCIÓN: Segunda add devuelve false.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E72_HashSetAddRetorno_Resuelto {

    public static void main(String[] args) {
            HashSet<Integer> nums = new HashSet<>();
                    System.out.println(nums.add(5));
                    System.out.println(nums.add(5));
        }
}
