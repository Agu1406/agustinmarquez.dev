package ev2.ut4_colecciones.u02arraylistymapas.ejercicios.resueltos;

import java.util.HashSet;
import java.util.Iterator;

/**
 * OBJETIVO: Recorre HashSet con Iterator.
 *
 * SOLUCIÓN: Mismo patron que en listas.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E87_SetIterator_Resuelto {

    public static void main(String[] args) {
            HashSet<String> datos = new HashSet<>();
                    Iterator<String> recorrido;
                    datos.add("uno");
                    datos.add("dos");
                    recorrido = datos.iterator();
                    while (recorrido.hasNext()) {
                        System.out.println(recorrido.next());
                    }
        }
}
