package ev2.ut4_colecciones.u02arraylistymapas.ejercicios.resueltos;

import java.util.LinkedList;

/**
 * OBJETIVO: pollLast extrae el ultimo o null si vacia.
 *
 * SOLUCIÓN: Operacion en extremo derecho.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E107_LinkedListPollLast_Resuelto {

    public static void main(String[] args) {
            LinkedList<Integer> nums = new LinkedList<>();
                    nums.add(1);
                    nums.add(2);
                    System.out.println(nums.pollLast());
                    System.out.println(nums);
        }
}
