package ev3.ut6_pooavanzadaestructuras.u05coleccionesestructuras.teoria;

import java.util.ArrayDeque;
import java.util.Deque;
import java.util.LinkedList;
import java.util.Queue;

/**
 * Teoria: colas y pilas con Queue y Deque.
 *
 * Una cola (FIFO) atiende primero al que llego antes: offer, peek y poll. Una pila (LIFO) saca
 * primero el ultimo que entro: push, peek y pop sobre ArrayDeque. Se recomienda ArrayDeque en
 * lugar de la clase antigua Stack.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U05_ColasPilas {

    public static void main(String[] args) {
        Queue<String> cola;
        Deque<String> pila;
        String atendido;
        String deshecho;

        cola = new LinkedList<>();
        cola.offer("Cliente 1");
        cola.offer("Cliente 2");
        cola.offer("Cliente 3");
        System.out.println("Primero en la cola: " + cola.peek());
        while (!cola.isEmpty()) {
            atendido = cola.poll();
            System.out.println("Atendido: " + atendido + " (quedan " + cola.size() + ")");
        }

        pila = new ArrayDeque<>();
        pila.push("Escribir titulo");
        pila.push("Anadir parrafo");
        pila.push("Poner negrita");
        System.out.println("\nCima de la pila: " + pila.peek());
        while (!pila.isEmpty()) {
            deshecho = pila.pop();
            System.out.println("Deshecho: " + deshecho);
        }
    }
}
