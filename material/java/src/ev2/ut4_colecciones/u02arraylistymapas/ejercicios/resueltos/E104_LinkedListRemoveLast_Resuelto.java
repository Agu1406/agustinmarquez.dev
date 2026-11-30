package ev2.ut4_colecciones.u02arraylistymapas.ejercicios.resueltos;

import java.util.LinkedList;

/**
 * OBJETIVO: removeLast quita el ultimo elemento.
 *
 * SOLUCIÓN: size disminuye en uno.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E104_LinkedListRemoveLast_Resuelto {

    public static void main(String[] args) {
            LinkedList<String> items = new LinkedList<>();
                    items.add("a");
                    items.add("b");
                    items.removeLast();
                    System.out.println(items);
        }
}
