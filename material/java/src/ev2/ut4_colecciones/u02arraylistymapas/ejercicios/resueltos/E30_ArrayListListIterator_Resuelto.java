package ev2.ut4_colecciones.u02arraylistymapas.ejercicios.resueltos;

import java.util.ArrayList;
import java.util.ListIterator;

/**
 * OBJETIVO: Lista uno,dos,tres. Usa listIterator para imprimir hacia adelante y luego hacia
 * atras.
 *
 * SOLUCIÓN: ListIterator permite previous() tras llegar al final.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E30_ArrayListListIterator_Resuelto {

    public static void main(String[] args) {
            ArrayList<String> palabras = new ArrayList<>();
                    ListIterator<String> recorrido;
                    palabras.add("uno");
                    palabras.add("dos");
                    palabras.add("tres");
                    recorrido = palabras.listIterator();
                    while (recorrido.hasNext()) {
                        System.out.println(recorrido.next());
                    }
                    while (recorrido.hasPrevious()) {
                        System.out.println(recorrido.previous());
                    }
        }
}
