package ev2.ut4_colecciones.u02arraylistymapas.ejercicios.resueltos;

import java.util.Iterator;
import java.util.LinkedList;

/**
 * OBJETIVO: Iterator sobre LinkedList.
 *
 * SOLUCIÓN: Mismo patron de recorrido.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E100_LinkedListIterator_Resuelto {

    public static void main(String[] args) {
            LinkedList<String> datos = new LinkedList<>();
                    Iterator<String> recorrido;
                    datos.add("x");
                    datos.add("y");
                    recorrido = datos.iterator();
                    while (recorrido.hasNext()) {
                        System.out.println(recorrido.next());
                    }
        }
}
