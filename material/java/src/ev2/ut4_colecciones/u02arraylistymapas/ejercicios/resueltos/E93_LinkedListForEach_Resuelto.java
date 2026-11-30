package ev2.ut4_colecciones.u02arraylistymapas.ejercicios.resueltos;

import java.util.LinkedList;

/**
 * OBJETIVO: Recorre LinkedList con for-each.
 *
 * SOLUCIÓN: Recorrido identico a ArrayList.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E93_LinkedListForEach_Resuelto {

    public static void main(String[] args) {
            LinkedList<String> items = new LinkedList<>();
                    items.add("uno");
                    items.add("dos");
                    for (String item : items) {
                        System.out.println(item);
                    }
        }
}
