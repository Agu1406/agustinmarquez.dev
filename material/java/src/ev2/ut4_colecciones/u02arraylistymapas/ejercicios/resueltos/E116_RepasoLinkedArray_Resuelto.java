package ev2.ut4_colecciones.u02arraylistymapas.ejercicios.resueltos;

import java.util.ArrayList;
import java.util.LinkedList;

/**
 * OBJETIVO: Copia ArrayList a LinkedList y anade al inicio un elemento.
 *
 * SOLUCIÓN: Cambio de implementacion de lista.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E116_RepasoLinkedArray_Resuelto {

    public static void main(String[] args) {
            ArrayList<Integer> origen = new ArrayList<>();
                    LinkedList<Integer> destino;
                    origen.add(2);
                    origen.add(3);
                    destino = new LinkedList<>(origen);
                    destino.addFirst(1);
                    System.out.println(destino);
        }
}
