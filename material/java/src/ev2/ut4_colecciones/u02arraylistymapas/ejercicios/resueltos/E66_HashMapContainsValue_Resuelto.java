package ev2.ut4_colecciones.u02arraylistymapas.ejercicios.resueltos;

import java.util.HashMap;

/**
 * OBJETIVO: Comprueba containsValue para el numero 7 en un mapa de notas.
 *
 * SOLUCIÓN: containsValue busca en los valores, no en claves.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E66_HashMapContainsValue_Resuelto {

    public static void main(String[] args) {
            HashMap<String, Integer> notas = new HashMap<>();
                    notas.put("Ana", 7);
                    notas.put("Luis", 5);
                    System.out.println(notas.containsValue(7));
        }
}
