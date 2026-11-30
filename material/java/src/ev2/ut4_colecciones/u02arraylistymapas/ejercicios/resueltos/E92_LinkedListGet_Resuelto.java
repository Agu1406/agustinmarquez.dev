package ev2.ut4_colecciones.u02arraylistymapas.ejercicios.resueltos;

import java.util.LinkedList;

/**
 * OBJETIVO: LinkedList 10,20,30. get indice 1.
 *
 * SOLUCIÓN: get funciona igual que en ArrayList.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E92_LinkedListGet_Resuelto {

    public static void main(String[] args) {
            LinkedList<Integer> nums = new LinkedList<>();
                    nums.add(10);
                    nums.add(20);
                    nums.add(30);
                    System.out.println(nums.get(1));
        }
}
