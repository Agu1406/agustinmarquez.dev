package ev2.ut4_colecciones.u02arraylistymapas.ejercicios.resueltos;

import java.util.LinkedList;

/**
 * OBJETIVO: Simula cola: offer al final y poll al inicio.
 *
 * SOLUCIÓN: Deque via LinkedList.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E97_LinkedListComoCola_Resuelto {

    public static void main(String[] args) {
            LinkedList<String> cola = new LinkedList<>();
                    cola.offer("primero");
                    cola.offer("segundo");
                    System.out.println(cola.poll());
                    System.out.println(cola);
        }
}
