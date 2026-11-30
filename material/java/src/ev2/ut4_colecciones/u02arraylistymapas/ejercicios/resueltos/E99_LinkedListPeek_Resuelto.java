package ev2.ut4_colecciones.u02arraylistymapas.ejercicios.resueltos;

import java.util.LinkedList;

/**
 * OBJETIVO: peekFirst sin quitar el primer elemento.
 *
 * SOLUCIÓN: peek observa sin modificar.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E99_LinkedListPeek_Resuelto {

    public static void main(String[] args) {
            LinkedList<String> lista = new LinkedList<>();
                    lista.add("A");
                    lista.add("B");
                    System.out.println(lista.peekFirst());
                    System.out.println(lista.size());
        }
}
