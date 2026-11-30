package ev2.ut4_colecciones.u02arraylistymapas.ejercicios.resueltos;

import java.util.LinkedList;

/**
 * OBJETIVO: removeFirst quita y devuelve el primero.
 *
 * SOLUCIÓN: Lista queda sin ese elemento.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E103_LinkedListRemoveFirst_Resuelto {

    public static void main(String[] args) {
            LinkedList<Integer> nums = new LinkedList<>();
                    nums.add(5);
                    nums.add(6);
                    System.out.println(nums.removeFirst());
                    System.out.println(nums);
        }
}
