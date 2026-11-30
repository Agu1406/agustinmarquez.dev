package ev2.ut4_colecciones.u02arraylistymapas.ejercicios.resueltos;

import java.util.HashMap;

/**
 * OBJETIVO: Recorre keySet con for-each e imprime clave y get(clave).
 *
 * SOLUCIÓN: Combinar keySet con get.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E65_HashMapRecorrerKeys_Resuelto {

    public static void main(String[] args) {
            HashMap<String, Double> precios = new HashMap<>();
                    precios.put("Teclado", 25.0);
                    precios.put("Raton", 12.0);
                    for (String clave : precios.keySet()) {
                        System.out.println(clave + " -> " + precios.get(clave));
                    }
        }
}
