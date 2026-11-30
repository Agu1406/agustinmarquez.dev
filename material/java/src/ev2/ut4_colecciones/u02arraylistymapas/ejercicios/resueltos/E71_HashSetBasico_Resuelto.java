package ev2.ut4_colecciones.u02arraylistymapas.ejercicios.resueltos;

import java.util.HashSet;

/**
 * OBJETIVO: HashSet con java, python, java. Imprime size.
 *
 * SOLUCIÓN: El duplicado no aumenta size.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E71_HashSetBasico_Resuelto {

    public static void main(String[] args) {
            HashSet<String> langs = new HashSet<>();
                    langs.add("java");
                    langs.add("python");
                    langs.add("java");
                    System.out.println(langs.size());
        }
}
