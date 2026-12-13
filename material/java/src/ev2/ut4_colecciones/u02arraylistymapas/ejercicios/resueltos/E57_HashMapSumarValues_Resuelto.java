package ev2.ut4_colecciones.u02arraylistymapas.ejercicios.resueltos;

import java.util.HashMap;

/**
 * OBJETIVO: Suma las ventas Lunes 12, Martes 8 y Miercoles 15 recorriendo solo los valores del
 *
 * SOLUCIÓN: values() da las cantidades. El total es 35.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/agustinmarquez.dev">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E57_HashMapSumarValues_Resuelto {

    public static void main(String[] args) {
            HashMap<String, Integer> ventas;
            int total;
            ventas = new HashMap<>();
            total = 0;

            ventas.put("Lunes", 12);
            ventas.put("Martes", 8);
            ventas.put("Miercoles", 15);

            for (int cantidad : ventas.values()) {
                total += cantidad;
            }
            System.out.println("Total ventas: " + total);
        }
}
