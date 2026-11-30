package ev2.ut4_colecciones.u02arraylistymapas.teoria;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;

/**
 * OBJETIVO: Repaso ArrayList, Map y Set en un solo recorrido.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class U12_Repaso {

    public static void main(String[] args) {
        List<String> nombres = new ArrayList<>();
        nombres.add("Ana");
        nombres.add("Luis");
        nombres.add("Ana");

        Set<String> unicos = new HashSet<>(nombres);
        Map<String, Integer> longitudes = new HashMap<>();
        for (String nombre : unicos) {
            longitudes.put(nombre, nombre.length());
        }
        System.out.println("lista=" + nombres.size() + " unicos=" + unicos + " longitudes=" + longitudes);
    }
}
