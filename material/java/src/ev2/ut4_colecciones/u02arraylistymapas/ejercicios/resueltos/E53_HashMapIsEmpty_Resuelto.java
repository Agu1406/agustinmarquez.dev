package ev2.ut4_colecciones.u02arraylistymapas.ejercicios.resueltos;

import java.util.HashMap;

/**
 * OBJETIVO: Crea HashMap vacio, muestra isEmpty, anade un par y vuelve a comprobar.
 *
 * SOLUCIÓN: isEmpty cambia tras el primer put.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E53_HashMapIsEmpty_Resuelto {

    public static void main(String[] args) {
            HashMap<String, String> datos = new HashMap<>();
                    System.out.println("Vacio: " + datos.isEmpty());
                    datos.put("id", "1");
                    System.out.println("Vacio: " + datos.isEmpty());
        }
}
