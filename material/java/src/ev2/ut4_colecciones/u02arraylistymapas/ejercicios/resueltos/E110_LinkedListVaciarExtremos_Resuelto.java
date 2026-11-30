package ev2.ut4_colecciones.u02arraylistymapas.ejercicios.resueltos;

import java.util.LinkedList;

/**
 * OBJETIVO: Mientras size>1, pollFirst y pollLast alternando hasta uno.
 *
 * SOLUCIÓN: Reducir lista desde ambos extremos.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E110_LinkedListVaciarExtremos_Resuelto {

    public static void main(String[] args) {
            LinkedList<Integer> nums = new LinkedList<>();
                    nums.add(1);
                    nums.add(2);
                    nums.add(3);
                    nums.add(4);
                    while (nums.size() > 1) {
                        nums.pollFirst();
                        if (nums.size() > 1) {
                            nums.pollLast();
                        }
                    }
                    System.out.println(nums);
        }
}
