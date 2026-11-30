package ev2.ut4_colecciones.u02arraylistymapas.ejercicios.resueltos;

import java.util.ArrayList;
import java.util.Iterator;

/**
 * OBJETIVO: Lista 10,20,30. Recorre con Iterator de la coleccion e imprime cada valor.
 *
 * SOLUCIÓN: iterator() devuelve un recorrido sin indice.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E29_ArrayListIterator_Resuelto {

    public static void main(String[] args) {
            ArrayList<Integer> valores = new ArrayList<>();
                    Iterator<Integer> recorrido;
                    valores.add(10);
                    valores.add(20);
                    valores.add(30);
                    recorrido = valores.iterator();
                    while (recorrido.hasNext()) {
                        System.out.println(recorrido.next());
                    }
        }
}
