package ev3.ut6_pooavanzadaestructuras.u07repaso.teoria;

import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.Deque;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.TreeMap;

/**
 * Teoria: repaso de List, Set, Map y Deque (UT6).
 *
 * Eleccion rapida de coleccion: List si importa el orden y puede haber repetidos, Set si no
 * debe haber repetidos, Map si hay que buscar por clave, Deque como pila o cola. En la demo se
 * parte de una misma lista de pedidos y se obtiene cada estructura para ver la diferencia de
 * resultado.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U02_RepasoColecciones {

    public static void main(String[] args) {
        List<String> pedidos;
        Set<String> clientesDistintos;
        Map<String, Integer> pedidosPorCliente;
        Deque<String> pendientes;
        String proximo;

        pedidos = new ArrayList<>(List.of("Ana", "Luis", "Ana", "Marta", "Ana", "Luis"));
        clientesDistintos = new LinkedHashSet<>(pedidos);
        pedidosPorCliente = new TreeMap<>();
        pendientes = new ArrayDeque<>();

        for (String cliente : pedidos) {
            pedidosPorCliente.merge(cliente, 1, Integer::sum);
            pendientes.push(cliente);
        }

        System.out.println("List (con repetidos): " + pedidos);
        System.out.println("Set (sin repetidos): " + clientesDistintos);
        System.out.println("Map (pedidos por cliente): " + pedidosPorCliente);

        proximo = pendientes.pop();
        System.out.println("Deque como pila, sale el ultimo: " + proximo);
    }
}
