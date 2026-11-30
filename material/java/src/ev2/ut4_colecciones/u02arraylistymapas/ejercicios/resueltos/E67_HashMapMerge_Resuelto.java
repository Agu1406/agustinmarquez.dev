package ev2.ut4_colecciones.u02arraylistymapas.ejercicios.resueltos;

import java.util.HashMap;

/**
 * OBJETIVO: Usa merge en clave ventas para sumar cantidades 2 y 3.
 *
 * SOLUCIÓN: merge combina valores con una funcion de acumulacion.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E67_HashMapMerge_Resuelto {

    public static void main(String[] args) {
            HashMap<String, Integer> ventas = new HashMap<>();
                    ventas.merge("enero", 2, Integer::sum);
                    ventas.merge("enero", 3, Integer::sum);
                    System.out.println(ventas.get("enero"));
        }
}
