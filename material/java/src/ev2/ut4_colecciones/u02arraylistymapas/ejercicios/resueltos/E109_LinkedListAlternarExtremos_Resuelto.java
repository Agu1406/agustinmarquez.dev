package ev2.ut4_colecciones.u02arraylistymapas.ejercicios.resueltos;

import java.util.LinkedList;

/**
 * OBJETIVO: addFirst y addLast alternados para construir lista.
 *
 * SOLUCIÓN: Ver orden resultante al imprimir.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E109_LinkedListAlternarExtremos_Resuelto {

    public static void main(String[] args) {
            LinkedList<String> lista = new LinkedList<>();
                    lista.addLast("B");
                    lista.addFirst("A");
                    lista.addLast("C");
                    System.out.println(lista);
        }
}
