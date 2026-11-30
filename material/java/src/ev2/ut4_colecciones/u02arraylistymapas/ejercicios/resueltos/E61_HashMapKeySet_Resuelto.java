package ev2.ut4_colecciones.u02arraylistymapas.ejercicios.resueltos;

import java.util.HashMap;

/**
 * OBJETIVO: Mapa Lunes 1 Martes 2. Imprime keySet.
 *
 * SOLUCIÓN: keySet devuelve las claves sin los valores.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E61_HashMapKeySet_Resuelto {

    public static void main(String[] args) {
            HashMap<String, Integer> dias = new HashMap<>();
                    dias.put("Lunes", 1);
                    dias.put("Martes", 2);
                    System.out.println(dias.keySet());
        }
}
