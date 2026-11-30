package ev3.ut6_pooavanzadaestructuras.u07repaso.ejercicios.resueltos;

import java.util.EnumMap;
import java.util.Map;

/**
 * OBJETIVO: Define el enum EstadoPedido con PENDIENTE, ENVIADO y ENTREGADO. Con un array de
 * estados de pedidos cuenta cuantos hay de cada uno usando un EnumMap y muestralos.
 *
 * SOLUCIÓN: EnumMap<EstadoPedido, Integer> se inicializa a 0 con values() y merge suma uno por
 * cada pedido. Un for-each sobre entrySet muestra el recuento.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E10_EnumEstadosPedido_Resuelto {

    enum EstadoPedido {
        PENDIENTE, ENVIADO, ENTREGADO
    }

    public static void main(String[] args) {
        EstadoPedido[] pedidos;
        Map<EstadoPedido, Integer> recuento;

        pedidos = new EstadoPedido[]{
            EstadoPedido.PENDIENTE, EstadoPedido.ENVIADO, EstadoPedido.ENTREGADO,
            EstadoPedido.ENVIADO, EstadoPedido.PENDIENTE, EstadoPedido.ENVIADO
        };
        recuento = new EnumMap<>(EstadoPedido.class);

        for (EstadoPedido estado : EstadoPedido.values()) {
            recuento.put(estado, 0);
        }
        for (EstadoPedido estado : pedidos) {
            recuento.merge(estado, 1, Integer::sum);
        }

        for (Map.Entry<EstadoPedido, Integer> entrada : recuento.entrySet()) {
            System.out.println(entrada.getKey() + ": " + entrada.getValue());
        }
    }
}
