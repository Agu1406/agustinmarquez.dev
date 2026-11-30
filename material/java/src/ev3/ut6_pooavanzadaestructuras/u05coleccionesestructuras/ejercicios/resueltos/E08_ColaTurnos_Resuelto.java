package ev3.ut6_pooavanzadaestructuras.u05coleccionesestructuras.ejercicios.resueltos;

import java.util.LinkedList;
import java.util.Queue;

/**
 * OBJETIVO: Simula una cola de turnos con cuatro clientes. Muestra quien es el primero con peek
 * y atiende a todos con poll indicando cuantos quedan.
 *
 * SOLUCIÓN: Se usa una Queue sobre LinkedList. offer encola, peek consulta sin sacar y poll
 * atiende hasta que la cola queda vacia.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E08_ColaTurnos_Resuelto {

    public static void main(String[] args) {
        Queue<String> cola;
        String atendido;

        cola = new LinkedList<>();
        cola.offer("Ana");
        cola.offer("Luis");
        cola.offer("Marta");
        cola.offer("Pedro");

        System.out.println("Siguiente turno: " + cola.peek());
        while (!cola.isEmpty()) {
            atendido = cola.poll();
            System.out.println("Atendiendo a " + atendido + " (quedan " + cola.size() + ")");
        }
    }
}
