package ev2.ut4_colecciones.u02arraylistymapas.ejercicios.resueltos;

import java.util.Iterator;
import java.util.LinkedList;

/**
 * OBJETIVO: Recorre con descendingIterator de final a inicio.
 *
 * SOLUCIÓN: Iterador inverso de la lista.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E108_LinkedListDescendingIterator_Resuelto {

    public static void main(String[] args) {
            LinkedList<String> lista = new LinkedList<>();
                    Iterator<String> recorrido;
                    lista.add("1");
                    lista.add("2");
                    lista.add("3");
                    recorrido = lista.descendingIterator();
                    while (recorrido.hasNext()) {
                        System.out.println(recorrido.next());
                    }
        }
}
