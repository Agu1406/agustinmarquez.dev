package ev2.ut4_colecciones.u02arraylistymapas.ejercicios.resueltos;

import java.util.HashMap;

/**
 * OBJETIVO: Mapa con dos notas. Imprime values.
 *
 * SOLUCIÓN: values devuelve coleccion de valores.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E62_HashMapValues_Resuelto {

    public static void main(String[] args) {
            HashMap<String, Integer> notas = new HashMap<>();
                    notas.put("UT1", 8);
                    notas.put("UT2", 6);
                    System.out.println(notas.values());
        }
}
