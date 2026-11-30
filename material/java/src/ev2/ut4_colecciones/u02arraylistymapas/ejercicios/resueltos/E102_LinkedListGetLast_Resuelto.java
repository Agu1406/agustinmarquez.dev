package ev2.ut4_colecciones.u02arraylistymapas.ejercicios.resueltos;

import java.util.LinkedList;

/**
 * OBJETIVO: getLast devuelve el ultimo.
 *
 * SOLUCIÓN: Par de getFirst para extremos.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E102_LinkedListGetLast_Resuelto {

    public static void main(String[] args) {
            LinkedList<String> lista = new LinkedList<>();
                    lista.add("ini");
                    lista.add("fin");
                    System.out.println(lista.getLast());
        }
}
