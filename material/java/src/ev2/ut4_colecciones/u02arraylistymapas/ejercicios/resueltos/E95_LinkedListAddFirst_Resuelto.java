package ev2.ut4_colecciones.u02arraylistymapas.ejercicios.resueltos;

import java.util.LinkedList;

/**
 * OBJETIVO: addFirst inserta al inicio de la lista.
 *
 * SOLUCIÓN: Primer elemento visible con get(0).
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E95_LinkedListAddFirst_Resuelto {

    public static void main(String[] args) {
            LinkedList<String> pasos = new LinkedList<>();
                    pasos.add("medio");
                    pasos.addFirst("inicio");
                    System.out.println(pasos.get(0));
        }
}
