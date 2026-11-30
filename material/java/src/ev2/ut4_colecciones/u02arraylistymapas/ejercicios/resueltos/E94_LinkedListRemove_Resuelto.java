package ev2.ut4_colecciones.u02arraylistymapas.ejercicios.resueltos;

import java.util.LinkedList;

/**
 * OBJETIVO: Elimina el elemento en indice 0 de una LinkedList.
 *
 * SOLUCIÓN: remove(indice) desplaza el resto.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E94_LinkedListRemove_Resuelto {

    public static void main(String[] args) {
            LinkedList<String> cola = new LinkedList<>();
                    cola.add("A");
                    cola.add("B");
                    cola.remove(0);
                    System.out.println(cola);
        }
}
