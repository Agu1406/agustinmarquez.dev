package ev2.ut4_colecciones.u02arraylistymapas.ejercicios.resueltos;

import java.util.ArrayList;

/**
 * OBJETIVO: Lista java, sql, html. Recorrela con for-each e imprime cada lenguaje.
 *
 * SOLUCIÓN: for-each no necesita indice; la variable recorre cada elemento.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E22_ArrayListForEach_Resuelto {

    public static void main(String[] args) {
            ArrayList<String> langs = new ArrayList<>();
                    langs.add("java");
                    langs.add("sql");
                    langs.add("html");
                    for (String lang : langs) {
                        System.out.println(lang);
                    }
        }
}
