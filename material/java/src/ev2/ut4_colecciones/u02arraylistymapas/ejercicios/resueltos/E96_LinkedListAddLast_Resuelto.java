package ev2.ut4_colecciones.u02arraylistymapas.ejercicios.resueltos;

import java.util.LinkedList;

/**
 * OBJETIVO: addLast anade al final (equivalente a add).
 *
 * SOLUCIÓN: Ultimo indice es size()-1.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E96_LinkedListAddLast_Resuelto {

    public static void main(String[] args) {
            LinkedList<Integer> nums = new LinkedList<>();
                    int ultimo;
                    nums.add(1);
                    nums.addLast(2);
                    ultimo = nums.size() - 1;
                    System.out.println(nums.get(ultimo));
        }
}
