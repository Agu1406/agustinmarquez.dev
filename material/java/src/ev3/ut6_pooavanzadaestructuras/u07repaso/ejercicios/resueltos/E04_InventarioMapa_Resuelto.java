package ev3.ut6_pooavanzadaestructuras.u07repaso.ejercicios.resueltos;

import java.util.Map;
import java.util.TreeMap;

/**
 * OBJETIVO: Gestiona un inventario con un Map producto-stock. Anade tres productos, registra
 * una venta de 4 unidades y una reposicion de 10, y muestra los productos con menos de 5
 * unidades.
 *
 * SOLUCIÓN: merge con Integer::sum aplica ventas (valor negativo) y reposiciones. Un for-each
 * sobre entrySet filtra el stock bajo.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E04_InventarioMapa_Resuelto {

    public static void main(String[] args) {
        Map<String, Integer> stock;

        stock = new TreeMap<>();
        stock.put("Cuaderno", 12);
        stock.put("Boligrafo", 6);
        stock.put("Regla", 3);

        stock.merge("Boligrafo", -4, Integer::sum);
        stock.merge("Regla", 10, Integer::sum);

        for (Map.Entry<String, Integer> producto : stock.entrySet()) {
            System.out.println(producto.getKey() + ": " + producto.getValue());
            if (producto.getValue() < 5) {
                System.out.println("  stock bajo en " + producto.getKey());
            }
        }
    }
}
