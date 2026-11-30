package ev2.ut4_colecciones.u02arraylistymapas.ejercicios.resueltos;

import java.util.HashMap;

/**
 * OBJETIVO: putIfAbsent solo inserta si la clave no existia.
 *
 * SOLUCIÓN: La segunda llamada no sobrescribe.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E64_HashMapPutIfAbsent_Resuelto {

    public static void main(String[] args) {
            HashMap<String, Integer> mapa = new HashMap<>();
                    mapa.putIfAbsent("x", 10);
                    mapa.putIfAbsent("x", 99);
                    System.out.println(mapa.get("x"));
        }
}
