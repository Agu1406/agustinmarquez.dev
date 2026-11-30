package ev3.ut6_pooavanzadaestructuras.u05coleccionesestructuras.ejercicios.resueltos;

/**
 * OBJETIVO: Usa una cola (Queue) FIFO.
 *
 * SOLUCIÓN: ArrayDeque offer/poll.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E03_QueueCola_Resuelto {
    public static void main(String[] args) {
        java.util.Queue<String> cola = new java.util.ArrayDeque<>();
        cola.offer("uno");
        cola.offer("dos");
        System.out.println(cola.poll());
        System.out.println(cola.poll());
    }
}
