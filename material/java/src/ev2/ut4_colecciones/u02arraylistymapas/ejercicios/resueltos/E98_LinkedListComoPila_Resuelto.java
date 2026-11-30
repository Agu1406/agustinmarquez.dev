package ev2.ut4_colecciones.u02arraylistymapas.ejercicios.resueltos;

import java.util.LinkedList;

/**
 * OBJETIVO: push y pop en LinkedList como pila.
 *
 * SOLUCIÓN: push al inicio, pop quita el primero.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E98_LinkedListComoPila_Resuelto {

    public static void main(String[] args) {
            LinkedList<Integer> pila = new LinkedList<>();
                    pila.push(1);
                    pila.push(2);
                    System.out.println(pila.pop());
                    System.out.println(pila);
        }
}
