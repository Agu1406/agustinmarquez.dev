package ev2.ut4_colecciones.u02arraylistymapas.ejercicios.resueltos;

import java.util.HashSet;

/**
 * OBJETIVO: Set con A y B. contains de A y de Z.
 *
 * SOLUCIÓN: Busqueda por valor en conjunto.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */
public class E73_HashSetContains_Resuelto {

    public static void main(String[] args) {
            HashSet<String> letras = new HashSet<>();
                    letras.add("A");
                    letras.add("B");
                    System.out.println(letras.contains("A"));
                    System.out.println(letras.contains("Z"));
        }
}
