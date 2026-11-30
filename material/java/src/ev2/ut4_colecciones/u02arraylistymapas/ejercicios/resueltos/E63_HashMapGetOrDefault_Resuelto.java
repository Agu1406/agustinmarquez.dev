package ev2.ut4_colecciones.u02arraylistymapas.ejercicios.resueltos;

import java.util.HashMap;

/**
 * OBJETIVO: Pide clave inexistente con getOrDefault y valor 0.
 *
 * SOLUCIÓN: Evita null cuando falta la clave.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E63_HashMapGetOrDefault_Resuelto {

    public static void main(String[] args) {
            HashMap<String, Integer> stock = new HashMap<>();
                    stock.put("A", 3);
                    System.out.println(stock.getOrDefault("B", 0));
        }
}
